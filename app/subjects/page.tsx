import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { StudentNav } from '@/components/layout/StudentNav';
import { Footer } from '@/components/layout/Footer';
import { GameCartridge } from '@/components/landing/GameCartridge';
import { RetroCartridgeCard } from '@/components/subjects/RetroCartridgeCard';
import { MobileSubjectsView } from '@/components/mobile/MobileSubjectsView';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { OFFICIAL_HTML_LESSONS, Lesson } from '@/lib/supabase/types';
import { getAllStudentLessonsState } from '@/lib/learning/student-lesson-state';
import {
  Code2,
  Award,
  ArrowRight,
  BookOpen,
  Trophy,
  Gamepad2,
  Heart,
  Sparkles,
  CheckCircle2,
  Lock,
  Layers,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function SubjectsPage() {
  const supabase = await createClient();

  // Get current authenticated session fast without blocking on extra remote Auth roundtrip
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const user = session?.user;

  if (!user) {
    redirect('/login?redirectedFrom=/subjects');
  }

  // Fetch lesson configurations from Supabase and summaries concurrently
  const [dbLessonsResult, lessonSummaries] = await Promise.all([
    supabase
      .from('lessons')
      .select('*')
      .order('lesson_number', { ascending: true }),
    user ? getAllStudentLessonsState(user.id) : Promise.resolve([]),
  ]);

  const dbLessons = dbLessonsResult.data;
  const summariesMap = new Map(lessonSummaries.map((s) => [s.lessonId, s]));

  // Completed lesson IDs
  const completedLessonIds = lessonSummaries.filter((s) => s.isCompleted).map((s) => s.lessonId);

  // Merge catalog with DB data
  const lessons: Lesson[] = OFFICIAL_HTML_LESSONS.map((catalogLesson) => {
    const dbItem = dbLessons?.find((l) => l.id === catalogLesson.id);
    return {
      ...catalogLesson,
      title: dbItem?.title || catalogLesson.title,
      description: dbItem?.description || catalogLesson.description,
      google_slides_url: dbItem?.google_slides_url || null,
      is_published: dbItem ? dbItem.is_published : catalogLesson.lesson_number <= 8,
      quiz_enabled: dbItem ? dbItem.quiz_enabled : catalogLesson.lesson_number <= 8,
    };
  });

  // Calculate completed lesson numbers for sequential progression unlocking
  const completedLessonNumbers = new Set<number>();
  lessons.forEach((l) => {
    const sum = summariesMap.get(l.id);
    if (sum?.isCompleted || completedLessonIds.includes(l.id)) {
      completedLessonNumbers.add(l.lesson_number);
    }
  });

  const completedCount = completedLessonNumbers.size;
  const currentLevel = Math.min(completedCount * 100, 800);

  // Prepare serializable summaries for mobile view
  const plainSummaries: Record<string, {
    lessonId: string;
    isCompleted: boolean;
    status?: string;
    actionButtonLabel?: string;
    actionButtonUrl?: string;
    missionPassed?: boolean;
    hasMission?: boolean;
  }> = {};
  lessonSummaries.forEach((s) => {
    plainSummaries[s.lessonId] = {
      lessonId: s.lessonId,
      isCompleted: s.isCompleted,
      status: s.status,
      actionButtonLabel: s.actionButtonLabel,
      actionButtonUrl: s.actionButtonUrl,
      missionPassed: s.missionPassed,
      hasMission: s.hasMission,
    };
  });

  return (
    <div className="min-h-screen flex flex-col justify-between relative bg-[var(--bg-dark)] text-[var(--text-primary)] transition-colors duration-200 overflow-x-hidden">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,var(--border-glow),transparent_70%)] pointer-events-none -z-10 opacity-30" />

      <StudentNav level={currentLevel} />

      {/* =====================================================================
          MOBILE SUBJECTS VIEW (< md: Dedicated Mobile Experience)
          ===================================================================== */}
      <MobileSubjectsView
        lessons={lessons}
        completedCount={completedCount}
        completedLessonNumbers={Array.from(completedLessonNumbers)}
        summariesMap={plainSummaries}
      />

      {/* =====================================================================
          DESKTOP SUBJECTS VIEW (>= md: Clean Bento White & Blue Dashboard)
          ===================================================================== */}
      <main className="hidden md:block flex-1 w-full max-w-7xl mx-auto px-6 lg:px-10 py-6 relative z-10 space-y-6">
        {/* TOP BENTO ROW: Overview Progress Card (Left) + 3 Pastel Metric Cards (Right) */}
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Wide Soft Ice-Blue Overview Card */}
          <div className="lg:col-span-5 rounded-3xl bg-[#EBF4FF] dark:bg-slate-900/90 border border-sky-200/70 dark:border-slate-800 p-6 flex flex-col justify-between gap-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-thai font-semibold text-sky-700 dark:text-sky-400">
                  ภาพรวมการเรียนรู้ • DBT Center
                </p>
                <div className="text-3xl font-cyber font-extrabold text-slate-900 dark:text-white mt-1 tracking-tight">
                  {currentLevel} <span className="text-base font-mono font-semibold text-slate-500">/ 800 EXP</span>
                </div>
              </div>
              <span className="px-3 py-1.5 rounded-full bg-slate-900 text-white text-xs font-mono font-bold shadow-sm">
                {Math.round((completedCount / 8) * 100)}% DONE
              </span>
            </div>

            {/* Clean Progress Bar + Next Action */}
            <div className="space-y-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-thai text-slate-600 dark:text-slate-300">
                  <span>วิชาการเขียนภาษา HTML เบื้องต้น</span>
                  <span className="font-mono font-bold text-sky-700 dark:text-sky-400">
                    {completedCount}/8 บทเรียน
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-white/90 dark:bg-slate-950 overflow-hidden p-0.5 border border-sky-200/60 dark:border-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-500"
                    style={{ width: `${Math.max(4, Math.round((completedCount / 8) * 100))}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {(() => {
                  const activeLesson = lessons.find((l) => {
                    const sum = summariesMap.get(l.id);
                    const isUnlocked = l.lesson_number === 1 || completedLessonNumbers.has(l.lesson_number - 1);
                    return isUnlocked && !sum?.isCompleted;
                  });

                  if (activeLesson) {
                    return (
                      <Link
                        href={`/learn/${activeLesson.id}`}
                        className="px-4 py-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:brightness-105 text-white font-thai font-bold text-xs inline-flex items-center gap-1.5 shadow-sm transition-all"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-white" />
                        <span className="text-white">เรียนต่อบทที่ {activeLesson.lesson_number}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-white" />
                      </Link>
                    );
                  }
                  return (
                    <Link
                      href="/learn/html_01?mode=review"
                      className="px-4 py-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:brightness-105 text-white font-thai font-bold text-xs inline-flex items-center gap-1.5 shadow-sm transition-all"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-white" />
                      <span className="text-white">ทบทวนบทเรียน</span>
                      <ArrowRight className="w-3.5 h-3.5 text-white" />
                    </Link>
                  );
                })()}

                <Link
                  href="/profile"
                  className="px-3.5 py-2 rounded-full bg-white dark:bg-slate-800 border border-sky-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-thai font-semibold text-xs hover:border-sky-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <Award className="w-3.5 h-3.5 text-amber-500" />
                  <span>โปรไฟล์</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right 3 Pastel Vertical Bento Cards (Reference "Your Assets" Row) */}
          <div className="lg:col-span-7 grid grid-cols-3 gap-4">
            {/* Pastel Card 1: Soft Sky */}
            <div className="rounded-3xl bg-[#E8F4FD] dark:bg-slate-900/80 border border-sky-200/60 dark:border-slate-800 p-5 flex flex-col justify-between min-h-[175px]">
              <div>
                <div className="text-xl font-cyber font-extrabold text-slate-900 dark:text-white">
                  {completedCount} / 8 บท
                </div>
                <div className="text-xs font-thai text-slate-600 dark:text-slate-400 mt-0.5">
                  บทเรียนที่ผ่านแล้ว
                </div>
              </div>
              <div className="flex items-center justify-between pt-4">
                <div className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center text-sky-600 shadow-sm">
                  <Code2 className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-bold text-sky-700 dark:text-sky-400">
                  +100 EXP
                </span>
              </div>
            </div>

            {/* Pastel Card 2: Soft Mint */}
            <div className="rounded-3xl bg-[#E7F8EE] dark:bg-slate-900/80 border border-emerald-200/60 dark:border-slate-800 p-5 flex flex-col justify-between min-h-[175px]">
              <div>
                <div className="text-xl font-cyber font-extrabold text-slate-900 dark:text-white">
                  {completedCount} เหรียญ
                </div>
                <div className="text-xs font-thai text-slate-600 dark:text-slate-400 mt-0.5">
                  เหรียญรางวัลสะสม
                </div>
              </div>
              <div className="flex items-center justify-between pt-4">
                <div className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center text-emerald-600 shadow-sm">
                  <Trophy className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  {completedCount >= 8 ? '1 ถ้วย 🏆' : 'ครบ 8 = ถ้วย'}
                </span>
              </div>
            </div>

            {/* Pastel Card 3: Soft Indigo */}
            <div className="rounded-3xl bg-[#EEF2FF] dark:bg-slate-900/80 border border-indigo-200/60 dark:border-slate-800 p-5 flex flex-col justify-between min-h-[175px]">
              <div>
                <div className="text-xl font-cyber font-extrabold text-slate-900 dark:text-white">
                  DBT Hub
                </div>
                <div className="text-xs font-thai text-slate-600 dark:text-slate-400 mt-0.5">
                  คลังหลากหลายรายวิชา
                </div>
              </div>
              <div className="flex items-center justify-between pt-4">
                <div className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center text-indigo-600 shadow-sm">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-bold text-indigo-700 dark:text-indigo-400">
                  +เร็วๆ นี้
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* BOTTOM BENTO ROW: Clean Lesson List (Left 8 cols) + Dark Accent Promo Card (Right 4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Clean Modern Lesson List */}
          <div className="lg:col-span-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-color)] p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
              <div>
                <h3 className="text-base sm:text-lg font-cyber font-bold text-[var(--text-primary)]">
                  บทเรียนทั้งหมด — ภาษา HTML เบื้องต้น
                </h3>
                <p className="text-xs font-thai text-[var(--text-secondary)]">
                  ปลดล็อกตามลำดับบทเรียน เมื่อเรียนและทำแบบฝึกหัดผ่านจะได้รับ +100 EXP
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-[var(--accent-badge-bg)] border border-[var(--accent-badge-border)] text-xs font-mono font-bold text-[var(--accent-badge-text)]">
                {completedCount}/8 ผ่านแล้ว
              </span>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {lessons.map((lesson) => {
                const summary = summariesMap.get(lesson.id);
                const isCompleted = summary ? summary.isCompleted : completedLessonIds.includes(lesson.id);
                const isUnlocked = lesson.lesson_number === 1 || completedLessonNumbers.has(lesson.lesson_number - 1);
                const buttonLabel = isCompleted ? 'ทบทวน' : 'เข้าเรียน';
                const buttonUrl = isCompleted
                  ? `/learn/${lesson.id}?mode=review`
                  : `/learn/${lesson.id}`;

                return (
                  <div
                    key={lesson.id}
                    className="py-3.5 px-2 -mx-2 rounded-2xl flex items-center justify-between gap-4 hover:bg-slate-50/90 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm shrink-0 ${
                          isCompleted
                            ? 'bg-emerald-500 text-white'
                            : isUnlocked
                            ? 'bg-slate-900 dark:bg-sky-500 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 text-white" />
                        ) : isUnlocked ? (
                          String(lesson.lesson_number).padStart(2, '0')
                        ) : (
                          <Lock className="w-4 h-4" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-thai font-bold text-[var(--text-primary)] truncate">
                          บทที่ {lesson.lesson_number}: {lesson.title}
                        </div>
                        <div className="text-xs font-thai text-[var(--text-secondary)] truncate">
                          {lesson.description}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`hidden sm:inline-block text-xs font-mono font-bold ${
                          isCompleted
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : isUnlocked
                            ? 'text-sky-600 dark:text-sky-400'
                            : 'text-slate-400'
                        }`}
                      >
                        {isCompleted ? '+100 EXP ✓' : '+100 EXP'}
                      </span>

                      {isUnlocked ? (
                        <Link
                          href={buttonUrl}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-thai font-bold transition-all ${
                            isCompleted
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/40 hover:bg-emerald-100'
                              : 'bg-sky-600 hover:bg-sky-500 text-white shadow-sm'
                          }`}
                        >
                          {buttonLabel}
                        </Link>
                      ) : (
                        <span className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 text-xs font-thai font-medium">
                          ล็อกอยู่
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Signature Dark-Navy Accent Card (Reference "Earn free crypto" Style) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="bento-dark-card rounded-3xl bg-[#0f172a] text-white p-6 space-y-5 shadow-xl relative overflow-hidden">
              <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-sky-500/20 blur-2xl pointer-events-none" />
              <div className="relative z-10 space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-sky-300 text-[11px] font-mono font-bold">
                  <Gamepad2 className="w-3.5 h-3.5" />
                  <span>SPECIAL GAMES ARCADE</span>
                </span>

                <h3 className="bento-dark-title text-xl font-cyber font-extrabold leading-snug text-white">
                  {completedCount >= 8
                    ? 'ปลดล็อกมินิเกมพิเศษ DBT Center แล้ว!'
                    : 'เรียนครบ 8 บท ปลดล็อกมินิเกมพิเศษ!'}
                </h3>

                <p className="bento-dark-sub text-xs font-thai text-slate-300 leading-relaxed">
                  {completedCount >= 8
                    ? 'ยินดีด้วย! เข้าเล่น Jump Head Quiz และ PC Shooting ปกป้องฐานคอมพิวเตอร์ได้ทันที'
                    : `คุณผ่านไปแล้ว ${completedCount}/8 บทเรียน เหลืออีก ${8 - completedCount} บทเรียนเพื่อปลดล็อกโหมดมินิเกมพิเศษของ DBT Center`}
                </p>

                <div className="pt-2">
                  {completedCount >= 8 ? (
                    <Link
                      href="/quest"
                      className="bento-pill-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-sky-300 hover:bg-sky-200 text-slate-950 font-thai font-extrabold text-xs shadow-md transition-all active:scale-95"
                    >
                      <span>เข้าเล่นเกมพิเศษเลย</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : (
                    <Link
                      href="/learn/html_01"
                      className="bento-pill-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-sky-300 hover:bg-sky-200 text-slate-950 font-thai font-extrabold text-xs shadow-md transition-all active:scale-95"
                    >
                      <span>เริ่มเก็บ EXP ทันที</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* Secondary Clean Multi-Subject Roadmap Card */}
            <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-color)] p-5 space-y-3 shadow-sm">
              <div className="text-xs font-mono font-bold text-[var(--neon-accent)] uppercase tracking-wider">
                UPCOMING SUBJECTS
              </div>
              <h4 className="text-sm font-thai font-bold text-[var(--text-primary)]">
                รายวิชาใหม่ที่กำลังจะเปิดสอนใน DBT Center
              </h4>
              <ul className="space-y-2 text-xs font-thai text-[var(--text-secondary)]">
                <li className="flex items-center justify-between">
                  <span>• วิทยาการคำนวณ &amp; Python</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--accent-badge-bg)] text-[var(--accent-badge-text)]">Soon</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>• เทคโนโลยีธุรกิจดิจิทัล</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--accent-badge-bg)] text-[var(--accent-badge-text)]">Soon</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>• พื้นฐานฐานข้อมูล &amp; SQL</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--accent-badge-bg)] text-[var(--accent-badge-text)]">Soon</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
