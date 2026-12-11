'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PixelCharacter } from '@/components/character/PixelCharacter';
import { FormInput } from '@/components/ui/FormInput';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { saveStudentProfile } from '@/app/actions/student-profile';
import { LogoutButton } from '@/components/dashboard/LogoutButton';
import { MobileProfileView } from '@/components/mobile/MobileProfileView';
import { createClient } from '@/lib/supabase/client';
import {
  Profile,
  CharacterConfig,
  Lesson,
  LessonProgress,
  DEFAULT_CHARACTER_CONFIG,
  QuizAttempt,
} from '@/lib/supabase/types';
import {
  Star,
  Flag,
  BookOpen,
  Award,
  Trophy,
  Edit2,
  Settings,
  Shirt,
  GraduationCap,
  ArrowRight,
  X,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  User,
  Gamepad2,
  Heart,
  IdCard,
} from 'lucide-react';

interface ProfileViewProps {
  initialProfile: Profile;
  initialLessons: Lesson[];
  initialLessonProgress: LessonProgress[];
  initialQuizAttempts?: QuizAttempt[];
  avatarUrl?: string | null;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  initialProfile,
  initialLessons,
  initialLessonProgress,
  avatarUrl,
}) => {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [lessonProgressList, setLessonProgressList] =
    useState<LessonProgress[]>(initialLessonProgress);

  // Character Config with instantaneous local-storage retrieval (0ms latency)
  const [characterConfig, setCharacterConfig] = useState<CharacterConfig>(() => {
    if (typeof window !== 'undefined') {
      try {
        const cached = localStorage.getItem('com_quest_character_config');
        if (cached) {
          const parsed = JSON.parse(cached);
          if (parsed && typeof parsed === 'object') {
            return { ...DEFAULT_CHARACTER_CONFIG, ...parsed };
          }
        }
      } catch {}
    }
    return initialProfile.character_config || DEFAULT_CHARACTER_CONFIG;
  });

  React.useEffect(() => {
    setProfile(initialProfile);
    setLessonProgressList(initialLessonProgress);
    if (initialProfile.character_config) {
      setCharacterConfig((prev) => ({
        ...DEFAULT_CHARACTER_CONFIG,
        ...(initialProfile.character_config as CharacterConfig),
      }));
    }
  }, [initialProfile, initialLessonProgress]);

  // Real-time synchronization of character wardrobe changes across tabs, routes, and events
  React.useEffect(() => {
    const syncFromStorage = (newConfig?: CharacterConfig) => {
      if (newConfig) {
        setCharacterConfig((prev) => ({
          ...DEFAULT_CHARACTER_CONFIG,
          ...newConfig,
        }));
        return;
      }
      try {
        const cached = localStorage.getItem('com_quest_character_config');
        if (cached) {
          const parsed = JSON.parse(cached);
          if (parsed && typeof parsed === 'object') {
            setCharacterConfig((prev) => ({
              ...DEFAULT_CHARACTER_CONFIG,
              ...parsed,
            }));
          }
        }
      } catch {}
    };

    // Immediate sync on mount
    syncFromStorage();

    const handleCustomEvent = (e: Event) => {
      const customEvt = e as CustomEvent<CharacterConfig>;
      if (customEvt.detail) {
        syncFromStorage(customEvt.detail);
      } else {
        syncFromStorage();
      }
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'com_quest_character_config' && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (parsed && typeof parsed === 'object') {
            setCharacterConfig((prev) => ({
              ...DEFAULT_CHARACTER_CONFIG,
              ...parsed,
            }));
          }
        } catch {}
      }
    };

    const handleFocus = () => {
      syncFromStorage();
    };

    window.addEventListener('comquest_character_updated', handleCustomEvent);
    window.addEventListener('storage', handleStorage);
    window.addEventListener('focus', handleFocus);

    // Also fetch latest profile from Supabase in background to guarantee cross-device consistency
    let isMounted = true;
    async function fetchLatestConfigFromSupabase() {
      try {
        const supabase = createClient();
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (!session?.user) return;

        const { data: latestProfile } = await supabase
          .from('profiles')
          .select('character_config')
          .eq('id', session.user.id)
          .maybeSingle();

        if (isMounted && latestProfile?.character_config) {
          const fetchedConfig = latestProfile.character_config as CharacterConfig;
          setCharacterConfig((prev) => ({
            ...DEFAULT_CHARACTER_CONFIG,
            ...fetchedConfig,
          }));
          try {
            localStorage.setItem('com_quest_character_config', JSON.stringify(fetchedConfig));
          } catch {}
        }
      } catch {}
    }

    fetchLatestConfigFromSupabase();

    return () => {
      isMounted = false;
      window.removeEventListener('comquest_character_updated', handleCustomEvent);
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  // Modal State for Editing Profile
  const [editingProfile, setEditingProfile] = useState(false);
  const [usernameInput, setUsernameInput] = useState(profile.username || '');
  const [studentIdInput, setStudentIdInput] = useState(profile.student_id || '');
  const [firstNameInput, setFirstNameInput] = useState(profile.first_name || '');
  const [lastNameInput, setLastNameInput] = useState(profile.last_name || '');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);

  React.useEffect(() => {
    setUsernameInput(profile.username || '');
    setStudentIdInput(profile.student_id || '');
    setFirstNameInput(profile.first_name || '');
    setLastNameInput(profile.last_name || '');
  }, [profile.username, profile.student_id, profile.first_name, profile.last_name]);

  // Default selected lesson node to the next uncompleted lesson (or Lesson 1) so the detail card is always rich
  const defaultActiveLesson = React.useMemo(() => {
    const eightLessons = initialLessons.slice(0, 8);
    const nextUncompleted = eightLessons.find(
      (l) => !initialLessonProgress.some((p) => p.lesson_id === l.id && p.completed)
    );
    return nextUncompleted || eightLessons[eightLessons.length - 1] || eightLessons[0] || null;
  }, [initialLessons, initialLessonProgress]);

  const [selectedLessonNode, setSelectedLessonNode] = useState<Lesson | null>(defaultActiveLesson);

  // Stats calculation (new accounts start cleanly at LV.00 and 0 EXP)
  const completedCoinsCount = lessonProgressList.filter((p) => p.completed).length;
  const playerLevel = Math.min(completedCoinsCount * 100, 800);
  const currentLevelNumber = completedCoinsCount;
  const hasMasterTrophy = completedCoinsCount >= 8;
  const trophiesCount = hasMasterTrophy ? 1 : 0;
  const maxExp = 800;
  const expProgressPercent = Math.min(100, (playerLevel / maxExp) * 100);


  const displayName =
    profile.first_name && profile.last_name
      ? `${profile.first_name} ${profile.last_name}`
      : profile.first_name || profile.username || 'นักเรียน DBT Center';

  // Save profile info
  const handleSaveProfileInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);

    const cleanId = studentIdInput.trim();
    if (cleanId) {
      if (!/^\d+$/.test(cleanId)) {
        setProfileError('รหัสนักเรียนต้องเป็นตัวเลขเท่านั้น (ห้ามมีตัวอักษรหรือสัญลักษณ์)');
        return;
      }
      if (cleanId.length < 11) {
        setProfileError(
          `รหัสนักเรียนต้องเป็นตัวเลขครบ 11 หลัก (คุณกรอกเพียง ${cleanId.length} หลัก)`
        );
        return;
      }
      if (cleanId.length > 11) {
        setProfileError(
          `รหัสนักเรียนต้องเป็นตัวเลขครบ 11 หลัก (คุณกรอกเกิน: ${cleanId.length} หลัก)`
        );
        return;
      }
    }

    try {
      setSavingProfile(true);
      const res = await saveStudentProfile({
        username: usernameInput,
        firstName: firstNameInput,
        lastName: lastNameInput,
        studentId: studentIdInput,
      });

      if (!res.success) {
        setProfileError(res.error || 'ไม่สามารถบันทึกข้อมูลได้ กรุณาลองใหม่อีกครั้ง');
      } else if (res.profile) {
        setProfile(res.profile);
        setEditingProfile(false);
        setProfileSuccess('อัปเดตข้อมูลนักเรียนเรียบร้อยแล้ว');
        router.refresh();
        setTimeout(() => setProfileSuccess(null), 3500);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการเชื่อมต่อ';
      setProfileError(msg);
    } finally {
      setSavingProfile(false);
    }
  };

  const activeLesson = selectedLessonNode || defaultActiveLesson;
  const isActiveLessonCompleted = activeLesson
    ? lessonProgressList.some((p) => p.lesson_id === activeLesson.id && p.completed)
    : false;

  return (
    <div className="relative w-full space-y-4 animate-in fade-in duration-300 select-none">
      {/* Subtle Ambient Radial Glow */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,var(--border-glow),transparent_70%)] pointer-events-none -z-10 opacity-40" />

      {/* Success Toast */}
      {profileSuccess && (
        <div className="p-3 rounded-xl bg-emerald-950/85 border border-emerald-400 text-emerald-300 text-xs font-thai flex items-center gap-2 shadow-[0_0_20px_rgba(52,211,153,0.3)] animate-in fade-in">
          <Award className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{profileSuccess}</span>
        </div>
      )}

      {/* =========================================================================
          MOBILE PROFILE VIEW (< md: Dedicated Mobile Experience)
          ========================================================================= */}
      <MobileProfileView
        profile={profile}
        characterConfig={characterConfig}
        displayName={displayName}
        currentLevelNumber={currentLevelNumber}
        playerLevel={playerLevel}
        maxExp={maxExp}
        expProgressPercent={expProgressPercent}
        completedCoinsCount={completedCoinsCount}
        trophiesCount={trophiesCount}
        hasMasterTrophy={hasMasterTrophy}
        initialLessons={initialLessons}
        lessonProgressList={lessonProgressList}
        onOpenEditModal={() => setEditingProfile(true)}
      />

      {/* =========================================================================
          DESKTOP PROFILE VIEW (>= md: Compact, Airy Single-Viewport Bento UI)
          ========================================================================= */}
      <div className="hidden md:block">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* LEFT COLUMN: PLAYER IDENTITY & COMPACT AVATAR CARD (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-[var(--bg-card)] border border-[var(--border-color)] rounded-3xl overflow-hidden shadow-sm">
            <div className="h-1.5 w-full bg-gradient-to-r from-sky-500 to-blue-600" />

            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
              {/* Role & Quick Edit */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-badge-bg)] border border-[var(--accent-badge-border)] text-[var(--accent-badge-text)] text-xs font-thai font-semibold">
                  <GraduationCap className="w-3.5 h-3.5 text-[var(--neon-accent)]" />
                  <span>{profile.role === 'admin' ? 'คุณครูผู้สอน' : 'นักเรียน'}</span>
                </span>

                <button
                  type="button"
                  onClick={() => setEditingProfile(true)}
                  title="แก้ไขข้อมูลส่วนตัว"
                  className="px-3 py-1 rounded-full bg-[var(--accent-badge-bg)] hover:brightness-95 border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--neon-accent)] text-xs font-thai font-medium inline-flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Edit2 className="w-3 h-3" />
                  <span>แก้ไข</span>
                </button>
              </div>

              {/* Compact Avatar Stage */}
              <div className="relative w-full rounded-2xl bg-[#EBF4FF] dark:bg-slate-900/90 border border-sky-200/70 dark:border-slate-800 px-4 py-3.5 flex flex-col items-center justify-center gap-2">
                <div className="relative z-10 flex flex-col items-center">
                  <PixelCharacter config={characterConfig} size={112} animate={true} />
                  <div className="w-24 h-2.5 -mt-1.5 rounded-full bg-sky-400/25 border border-sky-400/40" />
                </div>

                <Link
                  href="/character"
                  className="w-full py-2 px-4 text-center rounded-full bg-[var(--bg-surface)] hover:bg-gradient-to-r hover:from-sky-500 hover:to-blue-600 border border-[var(--border-color)] text-xs font-thai font-bold text-[var(--neon-accent)] hover:text-white transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Shirt className="w-3.5 h-3.5" />
                  <span>แต่งตัวละคร</span>
                </Link>
              </div>

              {/* Identity Info */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-center gap-2">
                  {avatarUrl && (
                    <img
                      src={avatarUrl}
                      alt={profile.username || 'Avatar'}
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full object-cover border-2 border-sky-400 shrink-0"
                    />
                  )}
                  <h1 className="font-cyber font-extrabold text-xl text-[var(--text-primary)] tracking-tight truncate">
                    {profile.username || 'adventurer'}
                  </h1>
                </div>

                <div className="space-y-1.5 bg-[var(--accent-badge-bg)]/60 border border-[var(--border-color)] rounded-2xl p-3 text-xs font-thai">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[var(--text-secondary)] flex items-center gap-1.5">
                      <IdCard className="w-3.5 h-3.5 text-[var(--neon-accent)]" />
                      <span>รหัสนักเรียน</span>
                    </span>
                    <span className="font-mono text-[var(--accent-badge-text)] font-bold">
                      {profile.student_id ? profile.student_id : 'ยังไม่ระบุ'}
                    </span>
                  </div>

                  {(profile.first_name || profile.last_name) && (
                    <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[var(--border-color)]">
                      <span className="text-[var(--text-secondary)] flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[var(--neon-accent)]" />
                        <span>ชื่อ-นามสกุล</span>
                      </span>
                      <span className="text-[var(--text-primary)] font-semibold truncate max-w-[165px]">
                        {displayName}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Account Settings Button */}
              <button
                type="button"
                onClick={() => setEditingProfile(true)}
                className="w-full py-2.5 px-4 rounded-2xl bg-[var(--accent-badge-bg)] hover:brightness-95 border border-[var(--border-color)] text-[var(--text-primary)] font-thai font-semibold text-xs flex items-center justify-between cursor-pointer transition-all group"
              >
                <span className="flex items-center gap-2">
                  <Settings className="w-4 h-4 text-[var(--neon-accent)] group-hover:rotate-45 transition-transform" />
                  <span>ตั้งค่าข้อมูลบัญชี</span>
                </span>
                <ChevronRight className="w-4 h-4 text-[var(--text-muted)] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: LEVEL, STATS & 8-LESSON ROADMAP (lg:col-span-8) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {/* UPPER RIGHT BENTO CARD: LEVEL, EXP BAR & 3 COMPACT STATS */}
            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-3xl p-4 sm:p-5 space-y-4 shadow-sm">
              {/* Level & EXP Header */}
              <div className="p-3.5 rounded-2xl bg-[#EBF4FF] dark:bg-slate-900/90 border border-sky-200/70 dark:border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="px-3 py-1 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-sm">
                      <span className="font-cyber font-extrabold text-xl tracking-wide text-white">
                        LV.{currentLevelNumber < 10 ? `0${currentLevelNumber}` : currentLevelNumber}
                      </span>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono font-bold text-[var(--neon-accent)] uppercase tracking-widest">
                        RANK
                      </div>
                      <div className="text-xs sm:text-sm font-thai text-[var(--text-primary)] font-bold">
                        {completedCoinsCount >= 8
                          ? 'ปรมาจารย์ HTML5 (Master)'
                          : completedCoinsCount >= 4
                          ? 'นักพัฒนาเว็บระดับกลาง'
                          : 'ผู้เรียนเริ่มต้น'}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-mono text-[var(--neon-accent)] font-extrabold text-sm sm:text-base">
                      {playerLevel} / {maxExp} EXP
                    </div>
                    <div className="text-[11px] font-mono text-[var(--text-secondary)]">
                      ความสำเร็จ {Math.round(expProgressPercent)}%
                    </div>
                  </div>
                </div>

                {/* Clean Progress Bar */}
                <div className="relative w-full h-2.5 bg-white dark:bg-slate-950 rounded-full overflow-hidden border border-sky-200/70 dark:border-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-700 ease-out"
                    style={{ width: `${Math.max(3, expProgressPercent)}%` }}
                  />
                </div>
              </div>

              {/* 3 Compact Pastel Stat Cards */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-2xl bg-[#E8F4FD] dark:bg-slate-900/80 border border-sky-200/70 dark:border-slate-800 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-sky-600 shadow-sm shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-cyber font-extrabold text-lg text-[var(--text-primary)] leading-tight">
                      {completedCoinsCount} / 8
                    </div>
                    <div className="text-[11px] font-thai text-[var(--text-secondary)] truncate">
                      บทเรียนที่ผ่าน
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#FEF9E7] dark:bg-slate-900/80 border border-amber-200/70 dark:border-slate-800 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-amber-500 shadow-sm shrink-0">
                    <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-cyber font-extrabold text-lg text-[var(--text-primary)] leading-tight">
                      {completedCoinsCount}
                    </div>
                    <div className="text-[11px] font-thai text-[var(--text-secondary)] truncate">
                      เหรียญที่ได้รับ
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-[#E7F8EE] dark:bg-slate-900/80 border border-emerald-200/70 dark:border-slate-800 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-emerald-600 shadow-sm shrink-0">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-cyber font-extrabold text-lg text-[var(--text-primary)] leading-tight">
                      {trophiesCount}
                    </div>
                    <div className="text-[11px] font-thai text-[var(--text-secondary)] truncate">
                      ถ้วยรางวัล
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* LOWER RIGHT BENTO CARD: 8-LESSON PROGRESS + SELECTED LESSON + SPECIAL GAMES */}
            <div className="flex-1 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-3.5 shadow-sm">
              {/* Header */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[var(--text-primary)] font-thai font-bold text-sm">
                  <Flag className="w-4 h-4 text-[var(--neon-accent)]" />
                  <span>ความก้าวหน้าบทเรียน (HTML5)</span>
                </div>
                <span className="text-xs font-mono font-bold text-[var(--accent-badge-text)] px-3 py-0.5 rounded-full bg-[var(--accent-badge-bg)] border border-[var(--accent-badge-border)]">
                  {completedCoinsCount}/8 บท
                </span>
              </div>

              {/* Compact 8-Lesson Nodes */}
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 text-center">
                {initialLessons.slice(0, 8).map((lesson, idx) => {
                  const isCompleted = lessonProgressList.some(
                    (p) => p.lesson_id === lesson.id && p.completed
                  );
                  const lessonNum = lesson.lesson_number || idx + 1;
                  const isSelected = activeLesson?.id === lesson.id;

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => setSelectedLessonNode(lesson)}
                      className={`flex flex-col items-center py-2 px-1 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[var(--accent-badge-bg)] border-[var(--neon-accent)] shadow-sm -translate-y-0.5'
                          : isCompleted
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-500/40'
                          : 'bg-[var(--bg-surface)] border-[var(--border-color)] hover:border-[var(--neon-accent)]'
                      }`}
                    >
                      <div
                        className={`relative w-8 h-8 rounded-full flex items-center justify-center ${
                          isCompleted
                            ? 'bg-emerald-500 text-white'
                            : isSelected
                            ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white'
                            : 'bg-[var(--accent-badge-bg)] text-[var(--text-muted)]'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        ) : (
                          <span className="text-xs font-mono font-bold">{lessonNum}</span>
                        )}
                      </div>
                      <span
                        className={`mt-1 text-[11px] font-thai font-semibold ${
                          isSelected
                            ? 'text-[var(--neon-accent)]'
                            : isCompleted
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        บท {lessonNum}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Lesson Action Row */}
              {activeLesson && (
                <div className="p-3 rounded-2xl bg-[var(--accent-badge-bg)]/70 border border-[var(--border-color)] flex items-center justify-between gap-3 text-xs font-thai">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[var(--text-primary)] text-xs sm:text-sm truncate">
                        บทที่ {activeLesson.lesson_number}: {activeLesson.title}
                      </span>
                      {isActiveLessonCompleted && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold shrink-0">
                          ผ่านแล้ว +100 EXP
                        </span>
                      )}
                    </div>
                    <p className="text-[var(--text-secondary)] text-[11px] truncate mt-0.5">
                      {activeLesson.description}
                    </p>
                  </div>

                  <Link
                    href={`/learn/${activeLesson.id}`}
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:brightness-105 text-white font-bold text-xs flex items-center gap-1.5 shrink-0 shadow-sm transition-all"
                  >
                    <span className="text-white">{isActiveLessonCompleted ? 'ทบทวน' : 'เข้าเรียน'}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                  </Link>
                </div>
              )}

              {/* Compact Special Games Banner (Dark Bento Accent Card) */}
              {(completedCoinsCount >= 8 || profile.role === 'admin') && (
                <div className="bento-dark-card p-3.5 rounded-2xl bg-[#0f172a] text-white flex items-center justify-between gap-3 text-xs font-thai shadow-md">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-sky-300 shrink-0">
                      <Gamepad2 className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="bento-dark-title font-bold text-white text-xs sm:text-sm truncate">
                        ปลดล็อกมินิเกมพิเศษ DBT Center แล้ว!
                      </div>
                      <p className="bento-dark-sub text-slate-300 text-[11px] truncate">
                        เข้าเล่น Jump Head Quiz และ PC Shooting ได้ทันที
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/quest"
                    className="bento-pill-btn px-4 py-2 rounded-full bg-sky-300 hover:bg-sky-200 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shrink-0 transition-all"
                  >
                    <span>เข้าเล่นเกมพิเศษ</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          EDIT PROFILE MODAL
          ========================================================================= */}
      {editingProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in">
          <div className="pixel-8bit-card w-full max-w-md rounded-2xl p-5 sm:p-7 border-2 border-cyan-400 shadow-[0_0_50px_rgba(0,240,255,0.4)] relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-cyan-500/30">
              <div className="flex items-center gap-2 text-white font-thai font-bold text-base">
                <Edit2 className="w-4 h-4 text-cyan-400" />
                <span>แก้ไขข้อมูลส่วนตัว</span>
              </div>
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ErrorMessage
              message={profileError}
              onDismiss={() => setProfileError(null)}
              className="mb-4"
            />

            <form onSubmit={handleSaveProfileInfo} className="space-y-4">
              <FormInput
                label="ชื่อเล่น / ชื่อตัวละคร (Nickname)"
                id="editUsername"
                name="username"
                placeholder="เช่น Achi, Ball, น้องบอล"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                helperText="ชื่อเล่นที่จะแสดงใต้ตัวละครของคุณ (ตั้งเป็นภาษาไทยหรืออังกฤษก็ได้)"
                disabled={savingProfile}
              />

              <div className="grid grid-cols-2 gap-3">
                <FormInput
                  label="ชื่อจริง"
                  id="editFirstName"
                  name="firstName"
                  placeholder="สมชาย"
                  value={firstNameInput}
                  onChange={(e) => setFirstNameInput(e.target.value)}
                  disabled={savingProfile}
                />
                <FormInput
                  label="นามสกุล"
                  id="editLastName"
                  name="lastName"
                  placeholder="ใจดี"
                  value={lastNameInput}
                  onChange={(e) => setLastNameInput(e.target.value)}
                  disabled={savingProfile}
                />
              </div>

              <FormInput
                label="รหัสนักเรียน (11 หลัก)"
                id="editStudentId"
                name="studentId"
                inputMode="numeric"
                maxLength={15}
                placeholder="68219100010"
                value={studentIdInput}
                onChange={(e) => setStudentIdInput(e.target.value)}
                helperText="กรอกตัวเลข 11 หลักตามบัตรประจำตัวนักเรียน"
                disabled={savingProfile}
              />

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingProfile(false)}
                  disabled={savingProfile}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-thai font-bold transition-colors"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="pixel-pop-btn px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-thai font-bold text-xs shadow-[0_0_15px_rgba(0,240,255,0.4)] cursor-pointer"
                >
                  {savingProfile ? 'กำลังบันทึก...' : 'บันทึกข้อมูล'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
