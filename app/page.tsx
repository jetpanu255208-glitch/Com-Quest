import React from 'react';
import Link from 'next/link';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MobileRedirectToLogin } from '@/components/mobile/MobileRedirectToLogin';
import {
  Trophy,
  BookOpen,
  ArrowRight,
  Code2,
  Sparkles,
  CheckCircle2,
  Gamepad2,
} from 'lucide-react';

export default async function HomePage() {
  // Server-side mobile detection: redirect straight to /login on mobile devices
  const headersList = await headers();
  const userAgent = headersList.get('user-agent') || '';
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);

  if (isMobile) {
    redirect('/login');
  }

  return (
    <>
      {/* MOBILE HOMEPAGE: DIRECT REDIRECT TO LOGIN (< md) */}
      <MobileRedirectToLogin />

      {/* DESKTOP / TABLET HOMEPAGE: CLEAN WHITE & BLUE BENTO UI */}
      <div className="hidden md:flex flex-col min-h-screen bg-[#EAF4FF] dark:bg-[var(--bg-dark)] text-[var(--text-primary)] relative overflow-x-hidden transition-colors">
        <Navbar />

        <main className="flex-1 relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-8 flex items-center">
          {/* Pure White Bento Container (No Left Sidebar Rail) */}
          <section className="w-full rounded-[28px] bg-white dark:bg-[#0b1220] border border-sky-100 dark:border-slate-800 shadow-[0_20px_60px_-15px_rgba(14,116,144,0.12)] p-6 lg:p-8 space-y-6">
            {/* Top Inner Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl lg:text-3xl font-cyber font-extrabold text-slate-900 dark:text-white tracking-tight">
                  DBT Center
                </h1>
                <span className="px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-500/30 text-sky-700 dark:text-sky-300 text-xs font-mono font-bold">
                  LEARNING HUB
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Link
                  href="/teacher/login"
                  className="min-h-[40px] px-4 py-2 rounded-full bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-thai font-semibold text-slate-700 dark:text-slate-200 transition-colors inline-flex items-center"
                >
                  สำหรับครูผู้สอน
                </Link>
                <Link
                  href="/login"
                  className="min-h-[40px] px-5 py-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:brightness-105 text-white text-xs font-thai font-bold shadow-sm transition-all inline-flex items-center gap-1.5"
                >
                  <span className="text-white">เข้าสู่ระบบ</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </Link>
              </div>
            </div>

            {/* TOP BENTO ROW: Ice-Blue Hero Card (Left) + Dark Accent Card (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Wide Soft Ice-Blue Welcome Card */}
              <div className="lg:col-span-7 rounded-3xl bg-[#EBF4FF] dark:bg-slate-900/90 border border-sky-200/70 dark:border-slate-800 p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-mono font-bold">
                    <Sparkles className="w-3 h-3 text-sky-300" />
                    <span>DBT CENTER PLATFORM</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-thai font-extrabold text-slate-900 dark:text-white leading-snug">
                    ศูนย์การเรียนรู้ยุคใหม่
                    <span className="block text-sky-600 dark:text-sky-400">
                      เรียนสนุก เข้าใจง่าย และลงมือทำจริง
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm font-thai text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                    เรียนรู้ผ่านบทเรียนแบบโต้ตอบ แบบฝึกหัดเก็บ EXP อัปเลเวล เหรียญรางวัล และมินิเกมเสริมทักษะในที่เดียว
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href="/register"
                    className="min-h-[44px] px-6 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white font-thai font-bold text-xs sm:text-sm shadow-sm hover:brightness-105 transition-all inline-flex items-center gap-2"
                  >
                    <span className="text-white">สมัครสมาชิกฟรี</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </Link>
                  <Link
                    href="/login"
                    className="min-h-[44px] px-5 py-2.5 rounded-full bg-white dark:bg-slate-800 border border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-thai font-semibold text-xs sm:text-sm hover:border-sky-400 transition-colors inline-flex items-center"
                  >
                    เข้าสู่ระบบนักเรียน
                  </Link>
                </div>
              </div>

              {/* Right: Signature High-Contrast Dark-Navy Accent Card */}
              <div className="lg:col-span-5 bento-dark-card rounded-3xl bg-[#0f172a] text-white p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-xl relative overflow-hidden">
                <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-sky-500/20 blur-2xl pointer-events-none" />
                <div className="relative z-10 space-y-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-sky-300 text-[11px] font-mono font-bold">
                    <Trophy className="w-3.5 h-3.5" />
                    <span>GAMIFIED LEARNING</span>
                  </span>
                  <h3 className="bento-dark-title text-xl sm:text-2xl font-thai font-extrabold leading-snug text-white">
                    เรียนฟรี สะสม EXP &amp; ปลดล็อกมินิเกม!
                  </h3>
                  <p className="bento-dark-sub text-xs sm:text-sm font-thai text-slate-300 leading-relaxed">
                    ทำบทเรียนและแบบทดสอบเพื่อสะสมเหรียญรางวัล อัปเลเวล และปลดล็อกมินิเกมพิเศษของ DBT Center
                  </p>
                </div>

                <div className="relative z-10 pt-1">
                  <Link
                    href="/register"
                    className="bento-pill-btn min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-sky-300 hover:bg-sky-200 text-slate-950 font-thai font-extrabold text-xs sm:text-sm shadow-md transition-all active:scale-95"
                  >
                    <span>เริ่มต้นเรียนเลย</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* ACTIVE SUBJECT CARD: ONLY การเขียน HTML เบื้องต้น */}
            <div className="rounded-3xl bg-[#F4F9FF] dark:bg-slate-900/80 border border-sky-200/80 dark:border-slate-800 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-md shadow-sky-500/20 shrink-0">
                  <Code2 className="w-7 h-7 text-white" />
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-[11px] font-thai font-bold">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>เปิดสอนขณะนี้</span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-800 border border-sky-200/80 dark:border-slate-700 text-sky-700 dark:text-sky-300 text-[11px] font-mono font-bold">
                      <BookOpen className="w-3 h-3" />
                      <span>8 บทเรียน • +800 EXP</span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-800 border border-sky-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-[11px] font-thai font-semibold">
                      <Gamepad2 className="w-3 h-3 text-sky-500" />
                      <span>มินิเกมพิเศษท้ายคอร์ส</span>
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-thai font-extrabold text-slate-900 dark:text-white">
                    การเขียน HTML เบื้องต้น
                  </h3>

                  <p className="text-xs sm:text-sm font-thai text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                    เรียนรู้โครงสร้างหน้าเว็บ แท็กพื้นฐาน การจัดรูปแบบ ฟอร์ม และฝึกเขียนโค้ดจริงผ่านแบบฝึกหัดโต้ตอบครบทั้ง 8 บทเรียน
                  </p>
                </div>
              </div>

              <div className="shrink-0">
                <Link
                  href="/subjects"
                  className="min-h-[44px] w-full md:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:brightness-105 text-white font-thai font-bold text-xs sm:text-sm shadow-sm transition-all inline-flex items-center justify-center gap-2"
                >
                  <span className="text-white">เข้าสู่บทเรียน HTML</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
