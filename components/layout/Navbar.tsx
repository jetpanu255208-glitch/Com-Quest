'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { GraduationCap, ShieldAlert, LogIn, UserPlus, Menu, X, LogOut, User, ShieldCheck, BookOpen } from 'lucide-react';
import { PrimaryButton } from '../ui/PrimaryButton';
import { SecondaryButton } from '../ui/SecondaryButton';
import { createClient } from '@/lib/supabase/client';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<{
    id: string;
    email?: string;
    name: string;
    role: 'user' | 'admin';
    avatarUrl?: string | null;
  } | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const pathname = usePathname();
  const router = useRouter();

  const isAuthPage =
    pathname === '/login' ||
    pathname === '/register' ||
    pathname === '/teacher/login';

  useEffect(() => {
    let isMounted = true;
    const supabase = createClient();

    async function loadUser() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        const user = session?.user;
        if (!user) {
          if (isMounted) {
            setCurrentUser(null);
            setAuthLoading(false);
          }
          return;
        }

        const { data: profile } = await supabase
          .from('profiles')
          .select('role, first_name, last_name, username')
          .eq('id', user.id)
          .maybeSingle();

        if (isMounted) {
          const displayName =
            profile?.first_name && profile?.last_name
              ? `${profile.first_name} ${profile.last_name}`
              : profile?.first_name || profile?.username || user.email?.split('@')[0] || 'ผู้ใช้งาน';

          const meta = user.user_metadata || {};
          const avatarUrl = meta.avatar_url || meta.picture || null;

          setCurrentUser({
            id: user.id,
            email: user.email,
            name: displayName,
            role: profile?.role === 'admin' ? 'admin' : 'user',
            avatarUrl,
          });
          setAuthLoading(false);
        }
      } catch (e) {
        if (isMounted) setAuthLoading(false);
      }
    }

    loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN' || event === 'SIGNED_OUT' || event === 'USER_UPDATED') {
        loadUser();
      }
    });

    return () => {
      isMounted = false;
      subscription?.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setCurrentUser(null);
    router.push('/login');
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-color)] bg-[var(--bg-surface)]/90 backdrop-blur-md shadow-sm transition-colors">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="DBT Center หน้าแรก"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 shadow-md shadow-sky-500/25 group-hover:shadow-lg group-hover:shadow-sky-500/35 transition-all">
            <GraduationCap className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-cyber text-base sm:text-lg font-extrabold tracking-wide text-[var(--text-primary)] group-hover:text-[var(--neon-accent)] transition-colors">
              DBT Center
            </span>
            <span className="text-[10px] font-mono font-semibold text-[var(--neon-accent)] tracking-widest uppercase">
              LEARNING HUB
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className={`text-sm font-thai font-medium transition-colors ${
              pathname === '/'
                ? 'text-[var(--neon-accent)] font-bold'
                : 'text-[var(--text-secondary)] hover:text-[var(--neon-accent)]'
            }`}
          >
            หน้าแรก
          </Link>
          <Link
            href="/subjects"
            className={`text-sm font-thai font-medium inline-flex items-center gap-1.5 transition-colors ${
              pathname === '/subjects'
                ? 'text-[var(--neon-accent)] font-bold'
                : 'text-[var(--text-secondary)] hover:text-[var(--neon-accent)]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>รายวิชาทั้งหมด</span>
          </Link>

          {/* Quick status pill */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-500/30 text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>ONLINE</span>
          </div>
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {currentUser ? (
            /* Logged in state */
            <div className="flex items-center gap-2.5">
              {currentUser.role === 'admin' ? (
                /* Admin / Teacher Active Badge */
                <Link
                  href="/teacher"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-950/60 border border-amber-500/50 text-amber-300 hover:bg-amber-900/60 text-xs font-cyber transition-all shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                  title="คลิกเพื่อไปแดชบอร์ดครูผู้สอน"
                >
                  <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="font-bold truncate max-w-[160px]">ครู: {currentUser.name}</span>
                </Link>
              ) : (
                /* Student Active Badge */
                <Link
                  href="/profile"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-500/50 text-cyan-300 hover:bg-cyan-900/60 text-xs font-cyber transition-all shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                  title="คลิกเพื่อไปโปรไฟล์ของคุณ"
                >
                  {currentUser.avatarUrl ? (
                    <img
                      src={currentUser.avatarUrl}
                      alt={currentUser.name}
                      referrerPolicy="no-referrer"
                      className="w-5 h-5 rounded-full object-cover border border-cyan-400/60 shrink-0"
                    />
                  ) : (
                    <User className="w-4 h-4 text-cyan-400 shrink-0" />
                  )}
                  <span className="font-bold truncate max-w-[160px]">{currentUser.name}</span>
                </Link>
              )}

              {/* Portal Jump Button */}
              <Link
                href={currentUser.role === 'admin' ? '/teacher' : '/profile'}
                className="px-3.5 py-1.5 rounded-full text-xs font-thai font-bold text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:brightness-105 shadow-sm transition-all"
              >
                <span className="text-white">
                  {currentUser.role === 'admin' ? 'ไปแดชบอร์ดครู' : 'โปรไฟล์นักเรียน'}
                </span>
              </Link>

              {/* Direct Logout Button */}
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-cyber text-rose-300 bg-rose-950/40 hover:bg-rose-950/80 border border-rose-500/40 hover:border-rose-400 transition-all cursor-pointer"
                title="ออกจากระบบ เพื่อสลับบัญชีหรือเข้าสู่ระบบใหม่"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>ออกจากระบบ</span>
              </button>
            </div>
          ) : !authLoading && (
            /* Logged out state */
            <>
              <Link
                href="/teacher/login"
                className={`
                  flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-cyber tracking-wide whitespace-nowrap shrink-0
                  text-amber-400/90 hover:text-amber-300 bg-amber-950/30 hover:bg-amber-950/60
                  border border-amber-500/30 hover:border-amber-400/60 transition-all
                `}
              >
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                <span>สำหรับครู</span>
              </Link>

              {!isAuthPage && (
                <>
                  <SecondaryButton href="/login" size="sm" icon={<LogIn className="w-3.5 h-3.5" />}>
                    เข้าสู่ระบบ
                  </SecondaryButton>
                  <PrimaryButton href="/register" size="sm" icon={<UserPlus className="w-3.5 h-3.5" />}>
                    สมัครสมาชิก
                  </PrimaryButton>
                </>
              )}

              {isAuthPage && (
                <SecondaryButton href="/" size="sm">
                  กลับหน้าแรก
                </SecondaryButton>
              )}
            </>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white focus:outline-none"
            aria-label="เมนูหลัก"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-cyan-500/20 bg-[#060913]/98 px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-2 pt-2">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md text-sm font-cyber text-slate-200 hover:bg-slate-900"
            >
              หน้าแรก
            </Link>

            {currentUser ? (
              <>
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                  <div className="text-xs font-thai">
                    <div className="text-slate-400 text-[10px]">เข้าสู่ระบบในชื่อ:</div>
                    <div className="font-bold text-cyan-300">{currentUser.name}</div>
                    <div className="text-[10px] text-amber-400">
                      {currentUser.role === 'admin' ? '🛡️ ครูผู้สอน / Admin' : '👤 นักเรียน (Student)'}
                    </div>
                  </div>
                  <Link
                    href={currentUser.role === 'admin' ? '/teacher' : '/profile'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-1.5 rounded bg-cyan-500 text-slate-950 font-bold text-xs"
                  >
                    ไปหน้าหลัก
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full px-3 py-2 rounded-md text-sm font-cyber text-rose-300 bg-rose-950/40 border border-rose-500/40 flex items-center justify-between"
                >
                  <span>ออกจากระบบ (สลับบัญชี)</span>
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-md text-sm font-cyber text-cyan-400 font-bold hover:bg-slate-900 flex items-center justify-between"
                >
                  <span>สมัครสมาชิก (นักเรียน)</span>
                  <UserPlus className="w-4 h-4" />
                </Link>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-md text-sm font-cyber text-slate-200 hover:bg-slate-900 flex items-center justify-between"
                >
                  <span>เข้าสู่ระบบ (นักเรียน)</span>
                  <LogIn className="w-4 h-4" />
                </Link>
                <Link
                  href="/teacher/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-md text-sm font-cyber text-amber-400 bg-amber-950/20 border border-amber-500/30 flex items-center justify-between"
                >
                  <span>เข้าสู่ระบบครูผู้สอน</span>
                  <ShieldAlert className="w-4 h-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
