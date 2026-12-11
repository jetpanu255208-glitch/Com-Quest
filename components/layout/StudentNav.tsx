'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BookOpen, User, Settings, Gamepad2, GraduationCap, LayoutGrid } from 'lucide-react';
import { LogoutButton } from '../dashboard/LogoutButton';
import { createClient } from '@/lib/supabase/client';
import { OFFICIAL_HTML_LESSONS } from '@/lib/supabase/types';

interface StudentNavProps {
  username?: string;
  level?: number;
  avatarUrl?: string | null;
}

export const StudentNav: React.FC<StudentNavProps> = ({
  username,
  level = 0,
  avatarUrl: initialAvatarUrl = null,
}) => {
  const pathname = usePathname();
  const router = useRouter();
  const [avatarUrl, setAvatarUrl] = useState<string | null>(initialAvatarUrl);
  const [imgError, setImgError] = useState(false);
  const [unlockedBonusGame, setUnlockedBonusGame] = useState<boolean>(level >= 800);
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  useEffect(() => {
    setPendingHref(null);
  }, [pathname]);

  useEffect(() => {
    if (initialAvatarUrl) {
      setAvatarUrl(initialAvatarUrl);
      setImgError(false);
    }
  }, [initialAvatarUrl]);

  useEffect(() => {
    if (level >= 800) {
      setUnlockedBonusGame(true);
      try {
        sessionStorage.setItem('comquest_bonus_unlocked', 'true');
      } catch {}
    }
  }, [level]);

  useEffect(() => {
    router.prefetch('/profile');
    router.prefetch('/subjects');
    router.prefetch('/settings');
    router.prefetch('/character');

    let cachedBonusStatus: string | null = null;
    try {
      cachedBonusStatus = sessionStorage.getItem('comquest_bonus_unlocked');
      if (cachedBonusStatus === 'true') {
        setUnlockedBonusGame(true);
        router.prefetch('/quest');
      }
    } catch {}

    const supabase = createClient();
    supabase.auth
      .getSession()
      .then(async ({ data: { session } }) => {
        const user = session?.user;
        if (!user) return;

        if (!initialAvatarUrl) {
          const meta = user.user_metadata;
          const pic = meta?.avatar_url || meta?.picture || null;
          if (pic) {
            setAvatarUrl(pic);
          }
        }

        // Only query DB for bonus unlock if not already cached in sessionStorage
        if (level < 800 && cachedBonusStatus === null) {
          const [progRes, quizRes, profRes] = await Promise.all([
            supabase
              .from('lesson_progress')
              .select('lesson_id, completed')
              .eq('user_id', user.id)
              .eq('completed', true),
            supabase
              .from('quiz_attempts')
              .select('lesson_id, passed')
              .eq('user_id', user.id)
              .eq('passed', true),
            supabase
              .from('profiles')
              .select('role')
              .eq('id', user.id)
              .maybeSingle(),
          ]);

          const completedIds = new Set<string>();
          progRes.data?.forEach((p) => {
            if (p.completed) completedIds.add(p.lesson_id);
          });
          quizRes.data?.forEach((q) => {
            if (q.passed) completedIds.add(q.lesson_id);
          });

          let count = 0;
          OFFICIAL_HTML_LESSONS.forEach((l) => {
            if (completedIds.has(l.id)) count += 1;
          });

          const isUnlocked = count >= 8 || profRes.data?.role === 'admin';
          setUnlockedBonusGame(isUnlocked);
          try {
            sessionStorage.setItem('comquest_bonus_unlocked', isUnlocked ? 'true' : 'false');
          } catch {}
          if (isUnlocked) {
            router.prefetch('/quest');
          }
        }
      })
      .catch(() => {});
  }, [router, initialAvatarUrl, level]);

  const activePath = pendingHref || pathname;

  const showBonusGame = level >= 800 || unlockedBonusGame;

  // Core Navigation Items (Special Game menu appears only when all 8 lessons are completed)
  const navItems = [
    {
      name: 'โปรไฟล์',
      href: '/profile',
      icon: <User className="w-5 h-5 sm:w-4 sm:h-4" />,
      isSpecial: false,
    },
    {
      name: 'วิชา',
      href: '/subjects',
      icon: <BookOpen className="w-5 h-5 sm:w-4 sm:h-4" />,
      isSpecial: false,
    },
    ...(showBonusGame
      ? [
          {
            name: 'เกมพิเศษ',
            href: '/quest',
            icon: <Gamepad2 className="w-5 h-5 sm:w-4 sm:h-4" />,
            isSpecial: true,
          },
        ]
      : []),
    {
      name: 'ตั้งค่า',
      href: '/settings',
      icon: <Settings className="w-5 h-5 sm:w-4 sm:h-4" />,
      isSpecial: false,
    },
  ];

  return (
    <>
      {/* =========================================================================
          MOBILE TOP HEADER (< md: Compact & Elegant)
          ========================================================================= */}
      <header
        className="md:hidden sticky top-0 z-40 w-full border-b border-[var(--border-color)] bg-[var(--bg-surface)]/95 backdrop-blur-md transition-colors"
        aria-label="Student Mobile Header"
      >
        <div className="px-4 h-12 flex items-center justify-between gap-2">
          {/* Left: Brand Logo */}
          <Link
            href="/profile"
            className="flex items-center gap-2 group focus:outline-none shrink-0"
            aria-label="DBT Center"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-sm">
              <span className="font-cyber text-white text-xs font-extrabold">
                D
              </span>
            </div>
            <span className="font-cyber text-sm font-bold text-[var(--text-primary)] tracking-wide">
              DBT Center
            </span>
          </Link>

          {/* Center: Current Page Name */}
          <div className="font-thai text-xs font-semibold text-[var(--text-secondary)] truncate">
            {navItems.find((item) => item.href === pathname)?.name || 'นักเรียน'}
          </div>

          {/* Right: Avatar Link */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/profile"
              title="โปรไฟล์ของฉัน"
              className="w-7 h-7 rounded-lg bg-[var(--accent-badge-bg)] border border-[var(--border-color)] flex items-center justify-center text-[var(--neon-accent)] overflow-hidden active:scale-95 transition-all"
            >
              {avatarUrl && !imgError ? (
                <img
                  src={avatarUrl}
                  alt={username || 'Profile'}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-3.5 h-3.5" />
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* =========================================================================
          DESKTOP LEFT ICON RAIL + CLEAN WHITE TOP BAR (>= md: Reference Bento Shell)
          ========================================================================= */}
      <aside
        data-student-rail="true"
        className="hidden md:flex fixed left-0 top-0 bottom-0 w-[76px] z-40 flex-col items-center justify-between py-5 bento-rail bg-[#0f172a] border-r border-slate-800/80 select-none"
        aria-label="Student Desktop Sidebar"
      >
        {/* Top Brand Square Tile */}
        <Link
          href="/profile"
          title="DBT Center"
          className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-100 to-white flex items-center justify-center shadow-md hover:scale-105 transition-transform"
        >
          <GraduationCap className="w-6 h-6 text-slate-900" />
        </Link>

        {/* Center Navigation Icons */}
        <nav className="flex flex-col items-center gap-3 w-full">
          {navItems.map((item) => {
            const isActive = activePath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                title={item.name}
                onClick={() => {
                  if (pathname !== item.href) {
                    setPendingHref(item.href);
                  }
                }}
                className={`relative w-full py-2.5 flex items-center justify-center transition-colors group ${
                  isActive
                    ? 'bento-rail-active text-white'
                    : item.isSpecial
                    ? 'text-amber-300 hover:text-amber-200'
                    : 'bento-rail-inactive text-slate-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-7 rounded-r-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]" />
                )}
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    isActive
                      ? 'bg-white/12 text-white'
                      : 'hover:bg-white/8'
                  }`}
                >
                  {item.href === '/profile' ? <LayoutGrid className="w-5 h-5" /> : item.icon}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Logout Trigger */}
        <div className="px-2">
          <LogoutButton variant="red" compact={true} />
        </div>
      </aside>

      <header
        className="hidden md:block sticky top-0 z-30 w-full border-b border-[var(--border-color)] bg-[var(--bg-surface)]/95 backdrop-blur-md transition-colors"
        aria-label="Student Desktop Header"
      >
        <div className="w-full px-6 lg:px-10 h-15 grid grid-cols-3 items-center gap-4">
          {/* Left: Clean Page Title */}
          <div className="flex items-center gap-2.5">
            <h2 className="font-cyber text-base lg:text-lg font-extrabold text-[var(--text-primary)] tracking-tight truncate">
              {navItems.find((item) => item.href === pathname)?.name || 'DBT Center'}
            </h2>
          </div>

          {/* Center: Web Logo + DBT Center Name */}
          <div className="flex items-center justify-center">
            <Link
              href="/profile"
              className="inline-flex items-center gap-2.5 group focus:outline-none"
              aria-label="DBT Center"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span className="font-cyber text-base font-extrabold tracking-wide text-[var(--text-primary)] group-hover:text-[var(--neon-accent)] transition-colors">
                DBT Center
              </span>
            </Link>
          </div>

          {/* Right: Quick Link & Clean Profile Pill */}
          <div className="flex items-center justify-end gap-2.5 shrink-0">
            <Link
              href="/subjects"
              className="px-3.5 py-1.5 rounded-full bg-[var(--accent-badge-bg)] hover:brightness-95 border border-[var(--accent-badge-border)] text-xs font-thai font-semibold text-[var(--accent-badge-text)] transition-all whitespace-nowrap"
            >
              คลังรายวิชา
            </Link>

            <Link
              href="/profile"
              title="โปรไฟล์ของฉัน"
              className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--neon-accent)] transition-all shadow-sm"
            >
              <div className="w-7 h-7 rounded-full bg-[var(--accent-badge-bg)] flex items-center justify-center text-[var(--neon-accent)] overflow-hidden shrink-0">
                {avatarUrl && !imgError ? (
                  <img
                    src={avatarUrl}
                    alt={username || 'Profile'}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </div>
              <span className="text-xs text-[var(--text-primary)] font-thai font-semibold max-w-[120px] truncate">
                {username || 'นักเรียน'}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* =========================================================================
          MOBILE BOTTOM NAVIGATION BAR (Clean & Minimal)
          ========================================================================= */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--bg-surface)]/98 backdrop-blur-md border-t border-[var(--border-color)] px-4 py-1.5 safe-bottom-nav transition-colors"
        aria-label="Mobile Navigation"
      >
        <div
          className={`max-w-md mx-auto grid ${
            showBonusGame ? 'grid-cols-4 gap-1.5' : 'grid-cols-3 gap-2'
          }`}
        >
          {navItems.map((item) => {
            const isActive = activePath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                onClick={() => {
                  if (pathname !== item.href) {
                    setPendingHref(item.href);
                  }
                }}
                className={`
                  flex flex-col items-center justify-center py-1.5 rounded-lg transition-colors min-h-[46px] select-none
                  ${
                    isActive
                      ? 'bg-[var(--accent-badge-bg)] text-[var(--neon-accent)] border border-[var(--border-color)]'
                      : item.isSpecial
                      ? 'bg-amber-500/15 border border-amber-400/50 text-amber-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }
                `}
              >
                <div
                  className={
                    isActive
                      ? 'text-[var(--neon-accent)]'
                      : item.isSpecial
                      ? 'text-amber-300'
                      : 'text-slate-400'
                  }
                >
                  {item.icon}
                </div>
                <span
                  className={`text-[11px] font-thai mt-0.5 ${
                    isActive
                      ? 'font-semibold text-slate-100'
                      : item.isSpecial
                      ? 'font-bold text-amber-300'
                      : 'font-normal'
                  }`}
                >
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};
