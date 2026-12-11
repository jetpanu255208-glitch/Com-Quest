import React from 'react';
import Link from 'next/link';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { InteractiveRetroRoomExperience } from '@/components/landing/InteractiveRetroRoomExperience';
import { MobileRedirectToLogin } from '@/components/mobile/MobileRedirectToLogin';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import {
  Trophy,
  BookOpen,
  ArrowRight,
  Code2,
  Sparkles,
  GraduationCap,
  Cpu,
  Database,
  Globe,
  CheckCircle2,
  Gamepad2,
  LayoutGrid,
  Settings,
  LogIn,
} from 'lucide-react';

export default async function HomePage() {
  // 1. Server-side mobile detection: redirect straight to /login on mobile devices
  const headersList = await headers();
  const userAgent = headersList.get('user-agent') || '';
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);

  if (isMobile) {
    redirect('/login');
  }

  const subjects = [
    {
      title: 'การพัฒนาเว็บด้วย HTML',
      en: 'Web & HTML5',
      desc: 'โครงสร้างเว็บ แท็กพื้นฐาน ฟอร์ม และฝึกเขียนโค้ดจริง 8 บทเรียน',
      status: 'active' as const,
      badge: 'เปิดสอนแล้ว',
      meta: '8 บทเรียน • +800 EXP',
      pastel: 'bg-[#E8F4FD] border-sky-200/70',
      accentText: 'text-sky-700',
      href: '/subjects',
      icon: <Code2 className="w-5 h-5 text-sky-600" />,
    },
    {
      title: 'วิทยาการคำนวณ & Python',
      en: 'Logic & Python',
      desc: 'การคิดเชิงคำนวณ อัลกอริทึม ตัวแปร เงื่อนไข และลูปแบบโต้ตอบ',
      status: 'soon' as const,
      badge: 'เร็วๆ นี้',
      meta: 'หลักสูตรใหม่',
      pastel: 'bg-[#E7F8EE] border-emerald-200/70',
      accentText: 'text-emerald-700',
      href: '/subjects',
      icon: <Cpu className="w-5 h-5 text-emerald-600" />,
    },
    {
      title: 'เทคโนโลยีธุรกิจดิจิทัล',
      en: 'Digital Business',
      desc: 'ระบบสารสนเทศ เครื่องมือดิจิทัล และการประยุกต์ใช้ในงานจริง',
      status: 'soon' as const,
      badge: 'เร็วๆ นี้',
      meta: 'หลักสูตรใหม่',
      pastel: 'bg-[#EEF2FF] border-indigo-200/70',
      accentText: 'text-indigo-700',
      href: '/subjects',
      icon: <Globe className="w-5 h-5 text-indigo-600" />,
    },
    {
      title: 'พื้นฐานฐานข้อมูล & SQL',
      en: 'Database & SQL',
      desc: 'ออกแบบตารางข้อมูล ความสัมพันธ์ และฝึกสืบค้นข้อมูลอย่างเป็นระบบ',
      status: 'soon' as const,
      badge: 'เร็วๆ นี้',
      meta: 'หลักสูตรใหม่',
      pastel: 'bg-[#FDF6E3] border-amber-200/70',
      accentText: 'text-amber-700',
      href: '/subjects',
      icon: <Database className="w-5 h-5 text-amber-600" />,
    },
  ];

  return (
    <>
      {/* MOBILE HOMEPAGE: DIRECT REDIRECT TO LOGIN (< md) */}
      <MobileRedirectToLogin />

      {/* DESKTOP HOMEPAGE: CLEAN MODERN WHITE & BLUE BENTO UI (Reference Inspired) */}
      <div className="hidden md:flex flex-col min-h-screen bg-[#EAF4FF] dark:bg-[var(--bg-dark)] text-[var(--text-primary)] relative overflow-x-hidden transition-colors">
        <Navbar />

        <main className="flex-1 relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 py-8 space-y-10">
          {/* =====================================================================
              BENTO DASHBOARD HERO SHELL (Pure White Rounded Frame + Dark Left Rail)
              ===================================================================== */}
          <section className="rounded-[32px] bg-[#0f172a] p-2.5 shadow-[0_24px_70px_-15px_rgba(15,23,42,0.18)] border border-slate-800/80">
            <div className="flex items-stretch min-h-[540px]">
              {/* Slim Dark-Navy Left Rail (Reference Aesthetic) */}
              <div className="w-16 shrink-0 flex flex-col items-center justify-between py-5 text-slate-400">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-100 to-white flex items-center justify-center shadow-sm">
                  <GraduationCap className="w-5 h-5 text-slate-900" />
                </div>

                <div className="flex flex-col items-center gap-4">
                  <Link href="/" title="ภาพรวม" className="w-10 h-10 rounded-xl bg-white/12 text-white flex items-center justify-center">
                    <LayoutGrid className="w-5 h-5" />
                  </Link>
                  <Link href="/subjects" title="รายวิชาทั้งหมด" className="w-10 h-10 rounded-xl hover:bg-white/8 text-slate-400 hover:text-white flex items-center justify-center transition-colors">
                    <BookOpen className="w-5 h-5" />
                  </Link>
                  <Link href="/quest" title="มินิเกมพิเศษ" className="w-10 h-10 rounded-xl hover:bg-white/8 text-slate-400 hover:text-white flex items-center justify-center transition-colors">
                    <Gamepad2 className="w-5 h-5" />
                  </Link>
                  <Link href="/settings" title="ตั้งค่า" className="w-10 h-10 rounded-xl hover:bg-white/8 text-slate-400 hover:text-white flex items-center justify-center transition-colors">
                    <Settings className="w-5 h-5" />
                  </Link>
                </div>

                <Link href="/login" title="เข้าสู่ระบบ" className="w-10 h-10 rounded-xl hover:bg-white/8 text-slate-400 hover:text-sky-300 flex items-center justify-center transition-colors">
                  <LogIn className="w-5 h-5" />
                </Link>
              </div>

              {/* Pure White Inner Bento Surface */}
              <div className="flex-1 rounded-[24px] bg-white dark:bg-[#0b1220] p-6 lg:p-8 flex flex-col justify-between gap-6">
                {/* Inner Top Bar */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <h1 className="text-2xl lg:text-3xl font-cyber font-extrabold text-slate-900 dark:text-white tracking-tight">
                      DBT Center
                    </h1>
                    <span className="px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-500/30 text-sky-700 dark:text-sky-300 text-xs font-mono font-bold">
                      MULTI-SUBJECT HUB
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Link
                      href="/teacher/login"
                      className="px-3.5 py-2 rounded-full bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 border border-slate-200 dark:border-slate-700 text-xs font-thai font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                    >
                      สำหรับครูผู้สอน
                    </Link>
                    <Link
                      href="/login"
                      className="px-4 py-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:brightness-105 text-white text-xs font-thai font-bold shadow-sm transition-all inline-flex items-center gap-1.5"
                    >
                      <span className="text-white">เข้าสู่ระบบ</span>
                      <ArrowRight className="w-3.5 h-3.5 text-white" />
                    </Link>
                  </div>
                </div>

                {/* TOP BENTO ROW: Ice-Blue Hero Card (Left) + 3 Pastel Subject Cards (Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  {/* Wide Soft Ice-Blue Welcome Card */}
                  <div className="lg:col-span-5 rounded-3xl bg-[#EBF4FF] dark:bg-slate-900/90 border border-sky-200/70 dark:border-slate-800 p-6 flex flex-col justify-between gap-5">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 text-white text-[11px] font-mono font-bold">
                        <Sparkles className="w-3 h-3 text-sky-300" />
                        <span>NEW PLATFORM</span>
                      </div>
                      <h2 className="text-2xl font-thai font-extrabold text-slate-900 dark:text-white leading-snug">
                        ศูนย์การเรียนรู้หลากหลายวิชา
                        <span className="block text-sky-600 dark:text-sky-400">เรียนสนุก เข้าใจง่าย ทันสมัย</span>
                      </h2>
                      <p className="text-xs font-thai text-slate-600 dark:text-slate-300 leading-relaxed">
                        รวมบทเรียนโต้ตอบ แบบฝึกหัดเก็บ EXP อัปเลเวล เหรียญรางวัล และมินิเกมเสริมทักษะไว้ในที่เดียว
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-2">
                      <Link
                        href="/register"
                        className="px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white font-thai font-bold text-xs shadow-sm hover:brightness-105 transition-all inline-flex items-center gap-1.5"
                      >
                        <span className="text-white">สมัครสมาชิกฟรี</span>
                        <ArrowRight className="w-3.5 h-3.5 text-white" />
                      </Link>
                      <Link
                        href="/subjects"
                        className="px-4 py-2.5 rounded-full bg-white dark:bg-slate-800 border border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-thai font-semibold text-xs hover:border-sky-400 transition-colors"
                      >
                        ดูรายวิชาทั้งหมด
                      </Link>
                    </div>
                  </div>

                  {/* Right 3 Pastel Vertical Cards */}
                  <div className="lg:col-span-7 grid grid-cols-3 gap-4">
                    {subjects.slice(0, 3).map((s) => (
                      <Link
                        key={s.title}
                        href={s.href}
                        className={`rounded-3xl ${s.pastel} dark:bg-slate-900/80 border p-5 flex flex-col justify-between min-h-[195px] hover:-translate-y-1 transition-all shadow-sm hover:shadow-md`}
                      >
                        <div>
                          <div className="text-sm font-thai font-extrabold text-slate-900 dark:text-white leading-snug">
                            {s.en}
                          </div>
                          <div className="text-[11px] font-thai text-slate-600 dark:text-slate-400 mt-1">
                            {s.title}
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4">
                          <div className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm">
                            {s.icon}
                          </div>
                          <span className={`text-[11px] font-thai font-bold ${s.accentText} dark:text-sky-400`}>
                            {s.badge}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* BOTTOM BENTO ROW: Clean Subject Table List (Left 7 cols) + Dark Navy Promo Card (Right 5 cols) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  {/* Left: Clean Borderless Subject List */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div className="flex items-center justify-between pb-2">
                      <h3 className="text-base font-thai font-extrabold text-slate-900 dark:text-white">
                        รายวิชาทั้งหมดใน DBT Center
                      </h3>
                      <span className="text-xs font-thai text-slate-500">
                        ขยายหลักสูตรต่อเนื่อง
                      </span>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                      {subjects.map((s) => (
                        <div
                          key={s.title}
                          className="py-3 px-2 -mx-2 rounded-2xl flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl bg-slate-900 dark:bg-slate-800 text-white flex items-center justify-center shrink-0">
                              {s.icon}
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-thai font-bold text-slate-900 dark:text-white truncate">
                                {s.title}
                              </div>
                              <div className="text-[11px] font-thai text-slate-500 truncate">
                                {s.desc}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span className="hidden sm:inline text-xs font-mono font-semibold text-slate-500">
                              {s.meta}
                            </span>
                            {s.status === 'active' ? (
                              <Link
                                href={s.href}
                                className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-[11px] font-thai font-bold inline-flex items-center gap-1"
                              >
                                <CheckCircle2 className="w-3 h-3" />
                                <span>เข้าเรียน</span>
                              </Link>
                            ) : (
                              <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 text-[11px] font-thai font-medium">
                                เร็วๆ นี้
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Signature High-Contrast Dark-Navy Accent Card */}
                  <div className="lg:col-span-5 bento-dark-card rounded-3xl bg-[#0f172a] text-white p-7 flex flex-col justify-between gap-5 shadow-xl relative overflow-hidden">
                    <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-sky-500/20 blur-2xl pointer-events-none" />
                    <div className="relative z-10 space-y-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-sky-300 text-[11px] font-mono font-bold">
                        <Trophy className="w-3.5 h-3.5" />
                        <span>GAMIFIED LEARNING</span>
                      </span>
                      <h3 className="bento-dark-title text-2xl font-thai font-extrabold leading-snug text-white">
                        เรียนฟรี สะสม EXP &amp; ปลดล็อกมินิเกม!
                      </h3>
                      <p className="bento-dark-sub text-xs sm:text-sm font-thai text-slate-300 leading-relaxed">
                        สมัครสมาชิกฟรีวันนี้เพื่อเริ่มทำบทเรียนโต้ตอบ เก็บเหรียญรางวัล และแข่งขันในมินิเกมพิเศษของ DBT Center
                      </p>
                    </div>

                    <div className="relative z-10 pt-2">
                      <Link
                        href="/register"
                        className="bento-pill-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-sky-300 hover:bg-sky-200 text-slate-950 font-thai font-extrabold text-xs sm:text-sm shadow-md transition-all active:scale-95"
                      >
                        <span>เริ่มต้นเรียนเลย</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* OPTIONAL INTERACTIVE LAUNCHPAD SHOWCASE */}
          <ScrollReveal className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-cyber font-bold text-slate-900 dark:text-white">
                  โหมดจำลองการเรียนรู้ Interactive
                </h2>
                <p className="text-xs font-thai text-slate-600 dark:text-slate-400">
                  คลิกที่ตลับบทเรียนเพื่อเข้าสู่ระบบแบบโต้ตอบของ DBT Center
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-sky-200/80 dark:border-slate-800 bg-[#080D1A] overflow-hidden shadow-lg arcade-dark-canvas">
              <InteractiveRetroRoomExperience />
            </div>
          </ScrollReveal>
        </main>

        <Footer />
      </div>
    </>
  );
}
