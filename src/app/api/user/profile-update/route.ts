// Student-safe profile updates. Replaces the direct PATCH on users that the
// profile language picker used to perform (which also let students edit their
// own email and name — pentest finding #7). This endpoint only accepts the
// fields a student is actually allowed to change.

import { NextRequest } from 'next/server';
import { guard, json, safeError } from '@/lib/security';
import { createAdminClient } from '@/lib/supabase';

const LANGS = ['en', 'hi', 'te', 'ta', 'kn', 'ml', 'bn', 'mr', 'gu'] as const;

export async function POST(req: NextRequest) {
  const g = await guard(req, {
    bucket: 'default',
    requireUser: true,
    schema: {
      language: { type: 'string', maxLen: 5, enum: LANGS },
      phone:    { type: 'string', maxLen: 20 },
      city:     { type: 'string', maxLen: 80 },
      state:    { type: 'string', maxLen: 80 },
    },
  });
  if (!g.ok) return g.response;

  try {
    const data = g.data as Record<string, string | undefined>;
    const update: Record<string, string> = {};
    for (const k of ['language', 'phone', 'city', 'state'] as const) {
      if (typeof data[k] === 'string' && data[k]!.length > 0) update[k] = data[k]!;
    }
    if (Object.keys(update).length === 0) return json({ error: 'No updatable fields provided' }, 400);

    const db = createAdminClient();
    if (!db) return json({ error: 'Server configuration error' }, 500);

    const { error } = await db.from('users').update(update).eq('id', g.userId!);
    if (error) return safeError(error);
    return json({ ok: true, updated: update });
  } catch (err) {
    return safeError(err);
  }
}
