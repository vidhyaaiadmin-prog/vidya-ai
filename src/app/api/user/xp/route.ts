// Server-side XP engine. Replaces the direct user_progress / xp_events writes
// stores.ts.addXP used to perform from the browser (which let a student PATCH
// their own XP to any value — pentest findings #3 and #4).
//
// The client sends only {event}; the server looks up the authoritative reward
// amount and writes both tables.

import { NextRequest } from 'next/server';
import { guard, json, safeError } from '@/lib/security';
import { createAdminClient } from '@/lib/supabase';
import { XP_REWARDS, type XPEvent } from '@/lib/utils';

const COUNTER_EVENTS: Partial<Record<XPEvent, 'total_quizzes' | 'total_doubts' | 'total_flashcards_reviewed'>> = {
  quiz_completed:  'total_quizzes',
  doubt_started:   'total_doubts',
  flashcard_known: 'total_flashcards_reviewed',
};

const VALID_EVENTS = Object.keys(XP_REWARDS) as XPEvent[];

export async function POST(req: NextRequest) {
  const g = await guard(req, {
    bucket: 'default',
    requireUser: true,
    schema: {
      event: { type: 'string', required: true, maxLen: 40, enum: VALID_EVENTS },
    },
  });
  if (!g.ok) return g.response;

  try {
    const { event } = g.data as { event: XPEvent };
    const amount = XP_REWARDS[event];
    if (amount === undefined) return json({ error: 'Unknown event' }, 400);

    const db = createAdminClient();
    if (!db) return json({ error: 'Server configuration error' }, 500);
    const userId = g.userId!;

    const { data: progress } = await db
      .from('user_progress')
      .select('xp, total_quizzes, total_doubts, total_flashcards_reviewed')
      .eq('user_id', userId)
      .single();
    if (!progress) return json({ error: 'Profile not found' }, 404);

    const newXP = (progress.xp as number) + amount;
    const counterField = COUNTER_EVENTS[event];
    const counterUpdate = counterField
      ? { [counterField]: ((progress[counterField] as number) ?? 0) + 1 }
      : {};

    const { error: progErr } = await db
      .from('user_progress')
      .update({ xp: newXP, ...counterUpdate })
      .eq('user_id', userId);
    if (progErr) return safeError(progErr);

    const { error: evtErr } = await db
      .from('xp_events')
      .insert({ user_id: userId, event, amount });
    if (evtErr) return safeError(evtErr);

    return json({ xp: newXP, event, amount, ...counterUpdate });
  } catch (err) {
    return safeError(err);
  }
}
