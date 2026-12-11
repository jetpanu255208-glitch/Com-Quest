import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { SpecialGamesHub } from '@/components/quest/SpecialGamesHub';
import { getAllStudentLessonsState } from '@/lib/learning/student-lesson-state';
import { OFFICIAL_HTML_LESSONS, CharacterConfig } from '@/lib/supabase/types';

export const dynamic = 'force-dynamic';

export default async function QuestPage() {
  const supabase = await createClient();

  const {
    data: { session },
  } = await supabase.auth.getSession();
  const user = session?.user;

  if (!user) {
    redirect('/login?redirectedFrom=/quest');
  }

  const [profileResult, lessonSummaries] = await Promise.all([
    supabase
      .from('profiles')
      .select('username, first_name, last_name, role, character_config')
      .eq('id', user.id)
      .maybeSingle(),
    getAllStudentLessonsState(user.id),
  ]);

  const profile = profileResult.data;
  const completedLessonIds = new Set(
    lessonSummaries.filter((s) => s.isCompleted).map((s) => s.lessonId)
  );

  let completedCount = 0;
  OFFICIAL_HTML_LESSONS.forEach((l) => {
    if (completedLessonIds.has(l.id)) {
      completedCount += 1;
    }
  });

  const isTeacher = profile?.role === 'admin';
  const displayName =
    profile?.username ||
    profile?.first_name ||
    user.user_metadata?.full_name ||
    user.email?.split('@')[0] ||
    'นักเรียน';

  const avatarUrl =
    user.user_metadata?.avatar_url || user.user_metadata?.picture || null;

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[var(--bg-dark)] flex items-center justify-center text-[var(--neon-accent)] font-cyber font-bold">
          LOADING DBT GAME CENTER...
        </div>
      }
    >
      <SpecialGamesHub
        completedLessonsCount={completedCount}
        totalLessonsCount={8}
        isTeacher={isTeacher}
        characterConfig={(profile?.character_config as CharacterConfig) || null}
        playerName={displayName}
        avatarUrl={avatarUrl}
      />
    </Suspense>
  );
}
