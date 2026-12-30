// Two-action quiz persistence. Replaces the direct quizzes INSERT/UPDATE the
// client used to perform (which let a student POST a fake quiz with score=100
// — pentest finding #5). Score and xp_earned are computed server-side from
// the stored question bank, never trusted from the client.
//
// action=start    body {subject, difficulty, questions} → {quizId}
// action=complete body {quizId, answers}                → {score, xp_earned}

import { NextRequest } from 'next/server';
import { guard, json, safeError } from '@/lib/security';
import { createAdminClient } from '@/lib/supabase';
import { XP_REWARDS } from '@/lib/utils';

type Question = { q: string; options: string[]; answer: number; explanation?: string };

export async function POST(req: NextRequest) {
  const g = await guard(req, {
    bucket: 'default',
    requireUser: true,
    schema: {
      action:     { type: 'string', required: true, maxLen: 20, enum: ['start', 'complete'] as const },
      subject:    { type: 'string', maxLen: 500 },
      difficulty: { type: 'string', maxLen: 20, enum: ['easy', 'medium', 'hard'] as const },
      questions:  { type: 'array',  maxLen: 50 },
      quizId:     { type: 'string', maxLen: 64 },
      answers:    { type: 'array',  maxLen: 50 },
    },
  });
  if (!g.ok) return g.response;

  try {
    const body = g.data as {
      action: 'start' | 'complete';
      subject?: string; difficulty?: string; questions?: Question[];
      quizId?: string; answers?: (number | null)[];
    };
    const db = createAdminClient();
    if (!db) return json({ error: 'Server configuration error' }, 500);
    const userId = g.userId!;

    if (body.action === 'start') {
      if (!body.subject || !body.difficulty || !Array.isArray(body.questions)) {
        return json({ error: 'Missing subject/difficulty/questions' }, 400);
      }
      const { data: row, error } = await db
        .from('quizzes')
        .insert({
          user_id: userId,
          subject: body.subject,
          difficulty: body.difficulty,
          questions: body.questions,
        })
        .select('id')
        .single();
      if (error || !row) return safeError(error);
      return json({ quizId: row.id });
    }

    if (!body.quizId || !Array.isArray(body.answers)) {
      return json({ error: 'Missing quizId/answers' }, 400);
    }

    const { data: quiz } = await db
      .from('quizzes')
      .select('questions, completed_at')
      .eq('id', body.quizId)
      .eq('user_id', userId)
      .single();
    if (!quiz) return json({ error: 'Quiz not found' }, 404);
    if (quiz.completed_at) return json({ error: 'Quiz already completed' }, 409);

    const questions = (quiz.questions as Question[]) ?? [];
    const answers = body.answers.slice(0, questions.length);
    const score = answers.filter((a, i) => a === questions[i]?.answer).length;
    const xpEarned =
      answers.reduce<number>((sum, a, i) =>
        sum + (a === questions[i]?.answer ? XP_REWARDS.quiz_correct : XP_REWARDS.quiz_wrong), 0,
      ) + XP_REWARDS.quiz_completed;

    const { error } = await db
      .from('quizzes')
      .update({
        answers,
        score,
        time_taken: null,
        xp_earned: xpEarned,
        completed_at: new Date().toISOString(),
      })
      .eq('id', body.quizId)
      .eq('user_id', userId);
    if (error) return safeError(error);

    return json({ score, total: questions.length, xp_earned: xpEarned });
  } catch (err) {
    return safeError(err);
  }
}
