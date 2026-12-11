import React from 'react';
import Link from 'next/link';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { InteractiveRetroRoomExperience } from '@/components/landing/InteractiveRetroRoomExperience';
import { MobileRedirectToLogin } from '@/components/mobile/MobileRedirectToLogin';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import {
  Trophy,
  BookOpen,
  ArrowRight,
  Code2,
  Sparkles,
  GraduationCap,
  Layers,
  Cpu,
  Database,
  Globe,
  CheckCircle2,
  Gamepad2,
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
      en: 'Web & HTML Foundations',
      desc: 'เรียนรู้โครงสร้างหน้าเว็บ แท็กพื้นฐาน ฟอร์ม และฝึกเขียนโค้ดจริง 8 บทเรียน พร้อมมินิเกมพิเศษ',
      status: 'active' as const,
      badge: 'เปิดสอนแล้ว • 8 บทเรียน',
      href: '/subjects',
      icon: <Code2 className="w-6 h-6" />,
    },
    {
      title: 'วิทยาการคำนวณ & Python',
      en: 'Logic & Python Basics',
      desc: 'ปูพื้นฐานการคิดเชิงคำนวณ อัลกอริทึม ตัวแปร เงื่อนไข และลูปผ่านโจทย์แบบโต้ตอบ',
      status: 'soon' as const,
      badge: 'เร็วๆ นี้',
      href: '/subjects',
      icon: <Cpu className="w-6 h-6" />,
    },
    {
      title: 'เทคโนโลยีธุรกิจดิจิทัล',
      en: 'Digital Business Tech',
      desc: 'เข้าใจระบบสารสนเทศ เครื่องมือดิจิทัลสมัยใหม่ และการประยุกต์ใช้ในงานธุรกิจ',
      status: 'soon' as const,
      badge: 'เร็วๆ นี้',
      href: '/subjects',
      icon: <Globe className="w-6 h-6" />,
    },
    {
      title: 'พื้นฐานฐานข้อมูล & SQL',
      en: 'Database & SQL',
      desc: 'ออกแบบตารางข้อมูล ความสัมพันธ์ และฝึกสืบค้นข้อมูลอย่างเป็นระบบ',
      status: 'soon' as const,
      badge: 'เร็วๆ นี้',
      href: '/subjects',
      icon: <Database className="w-6 h-6" />,
    },
  ];

  return (
    <>
      {/* MOBILE HOMEPAGE: DIRECT REDIRECT TO LOGIN (< md) */}
      <MobileRedirectToLogin />

      {/* DESKTOP HOMEPAGE: CLEAN MODERN WHITE & BLUE DBT CENTER (>= md) */}
      <div className="hidden md:flex flex-col min-h-screen bg-[var(--bg-dark)] text-[var(--text-primary)] relative overflow-x-hidden transition-colors">
        {/* Soft Blue Ambient Orbs */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[540px] pointer-events-none z-0">
          <div className="absolute -top-10 left-1/5 w-[28rem] h-[28rem] bg-sky-400/15 rounded-full blur-[120px]" />
          <div className="absolute top-16 right-1/5 w-[24rem] h-[24rem] bg-blue-500/10 rounded-full blur-[120px]" />
        </div>

        <Navbar />

        <main className="flex-1 relative z-10">
          {/* HERO SECTION */}
          <section className="relative pt-10 pb-12 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="text-center max-w-3xl mx-auto space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--accent-badge-bg)] border border-[var(--accent-badge-border)] text-[var(--accent-badge-text)] text-xs font-mono font-bold shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[var(--neon-accent)]" />
                <span>DBT CENTER • MODERN LEARNING PLATFORM</span>
              </div>

              <h1 className="text-4xl lg:text-5xl font-cyber font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
                ศูนย์การเรียนรู้หลากหลายวิชา{' '}
                <span className="bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
                  DBT Center
                </span>
              </h1>

              <p className="text-base lg:text-lg font-thai text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto">
                เรียนรู้หลากหลายรายวิชาให้สนุกและเข้าใจง่ายกว่าเดิม ด้วยบทเรียนแบบโต้ตอบ
                แบบฝึกหัดเก็บ EXP อัปเลเวล มินิเกมเสริมทักษะ และระบบติดตามผลการเรียนแบบเรียลไทม์
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <PrimaryButton href="/login" size="lg" icon={<ArrowRight className="w-4 h-4" />}>
                  เข้าสู่ระบบนักเรียน
                </PrimaryButton>
                <SecondaryButton href="/register" size="lg" variant="outline" icon={<GraduationCap className="w-4 h-4" />}>
                  สมัครสมาชิกฟรี
                </SecondaryButton>
                <SecondaryButton href="/teacher/login" size="lg" variant="teacher">
                  สำหรับครูผู้สอน
                </SecondaryButton>
              </div>
            </div>

            {/* Quick Highlights Bar */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-badge-bg)] flex items-center justify-center text-[var(--neon-accent)] shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-thai font-bold text-[var(--text-primary)]">หลากหลายรายวิชา</div>
                  <div className="text-xs font-thai text-[var(--text-secondary)]">ขยายหลักสูตรต่อเนื่องในที่เดียว</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-badge-bg)] flex items-center justify-center text-[var(--neon-accent)] shrink-0">
                  <Trophy className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-thai font-bold text-[var(--text-primary)]">ระบบ EXP & เหรียญรางวัล</div>
                  <div className="text-xs font-thai text-[var(--text-secondary)]">ปลดล็อกเลเวลและมินิเกมพิเศษ</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-badge-bg)] flex items-center justify-center text-[var(--neon-accent)] shrink-0">
                  <Gamepad2 className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-thai font-bold text-[var(--text-primary)]">เรียนผ่านกิจกรรมโต้ตอบ</div>
                  <div className="text-xs font-thai text-[var(--text-secondary)]">ฝึกปฏิบัติจริงพร้อมตรวจผลทันที</div>
                </div>
              </div>
            </div>
          </section>

          {/* MULTI-SUBJECT CATALOG SECTION */}
          <section className="py-12 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-badge-bg)] border border-[var(--accent-badge-border)] text-[var(--accent-badge-text)] text-xs font-mono font-bold">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>COURSES &amp; SUBJECTS</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-cyber font-bold text-[var(--text-primary)]">
                  รายวิชาในศูนย์การเรียนรู้ DBT Center
                </h2>
                <p className="text-sm font-thai text-[var(--text-secondary)]">
                  เลือกเรียนรู้ได้ตามความสนใจ พร้อมเพิ่มเติมรายวิชาใหม่ๆ อย่างต่อเนื่อง
                </p>
              </div>
              <SecondaryButton href="/subjects" size="sm" variant="outline" icon={<ArrowRight className="w-3.5 h-3.5" />}>
                ดูคลังรายวิชาทั้งหมด
              </SecondaryButton>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {subjects.map((subject, idx) => (
                <ScrollReveal key={subject.title} delay={idx * 60} className="h-full">
                  <div
                    className={`h-full flex flex-col justify-between p-5 rounded-2xl bg-[var(--bg-card)] border transition-all duration-200 shadow-sm hover:shadow-md ${
                      subject.status === 'active'
                        ? 'border-sky-400/60 ring-1 ring-sky-400/20'
                        : 'border-[var(--border-color)] opacity-90'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                            subject.status === 'active'
                              ? 'bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-sm'
                              : 'bg-[var(--accent-badge-bg)] text-[var(--neon-accent)]'
                          }`}
                        >
                          {subject.icon}
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-thai font-semibold border ${
                            subject.status === 'active'
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                              : 'bg-[var(--accent-badge-bg)] border-[var(--accent-badge-border)] text-[var(--text-secondary)]'
                          }`}
                        >
                          {subject.badge}
                        </span>
                      </div>

                      <div>
                        <div className="text-[11px] font-mono font-semibold text-[var(--neon-accent)] uppercase tracking-wider">
                          {subject.en}
                        </div>
                        <h3 className="text-base font-thai font-bold text-[var(--text-primary)] mt-0.5">
                          {subject.title}
                        </h3>
                      </div>

                      <p className="text-xs font-thai text-[var(--text-secondary)] leading-relaxed">
                        {subject.desc}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-[var(--border-color)]">
                      {subject.status === 'active' ? (
                        <Link
                          href={subject.href}
                          className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-thai font-bold text-xs shadow-sm hover:brightness-105 transition-all"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                          <span className="text-white">เข้าสู่บทเรียน</span>
                        </Link>
                      ) : (
                        <div className="w-full py-2 px-3 rounded-xl bg-[var(--accent-badge-bg)] text-[var(--text-muted)] font-thai font-medium text-xs text-center">
                          กำลังเตรียมเปิดสอน
                        </div>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>

          {/* INTERACTIVE LAUNCHPAD SHOWCASE */}
          <section className="py-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <ScrollReveal className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-cyber font-bold text-[var(--text-primary)]">
                  โหมดจำลองการเรียนรู้ Interactive
                </h2>
                <p className="text-xs sm:text-sm font-thai text-[var(--text-secondary)]">
                  คลิกที่ตลับบทเรียนเพื่อสัมผัสประสบการณ์เข้าสู่ระบบแบบโต้ตอบของ DBT Center
                </p>
              </div>
            </ScrollReveal>

            <div className="rounded-3xl border border-[var(--border-color)] bg-[#080D1A] overflow-hidden shadow-lg arcade-dark-canvas">
              <InteractiveRetroRoomExperience />
            </div>
          </section>

          {/* WHY DBT CENTER SECTION */}
          <section className="py-14 border-t border-[var(--border-color)] bg-[var(--bg-surface)]/60">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
              <ScrollReveal className="text-center max-w-2xl mx-auto mb-12 space-y-3">
                <div className="inline-block px-3 py-1 rounded-full bg-[var(--accent-badge-bg)] border border-[var(--accent-badge-border)] text-[var(--accent-badge-text)] font-mono text-xs font-bold tracking-wider">
                  WHY DBT CENTER
                </div>
                <h2 className="text-2xl sm:text-3xl font-cyber font-bold text-[var(--text-primary)]">
                  ออกแบบมาเพื่อการเรียนรู้ที่สะอาดตา ทันสมัย และมีส่วนร่วม
                </h2>
                <p className="text-[var(--text-secondary)] font-thai text-sm sm:text-base">
                  รวมเครื่องมือการเรียน การฝึกปฏิบัติ และการประเมินผลไว้ในแพลตฟอร์มเดียวสำหรับทั้งนักเรียนและครูผู้สอน
                </p>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ScrollReveal delay={0} className="h-full">
                  <div className="h-full p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-sm hover:shadow-md transition-all space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-[var(--accent-badge-bg)] border border-[var(--accent-badge-border)] flex items-center justify-center text-[var(--neon-accent)]">
                      <Code2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-thai font-bold text-[var(--text-primary)]">
                      1. บทเรียนและแบบฝึกหัดโต้ตอบ
                    </h3>
                    <p className="text-sm font-thai text-[var(--text-secondary)] leading-relaxed">
                      เรียนรู้ผ่านสื่อการสอนและพื้นที่ฝึกปฏิบัติแบบ Interactive ตรวจสอบคำตอบและผลลัพธ์ได้ทันทีบนเบราว์เซอร์โดยไม่ต้องติดตั้งโปรแกรมเพิ่ม
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={80} className="h-full">
                  <div className="h-full p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-sm hover:shadow-md transition-all space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-[var(--accent-badge-bg)] border border-[var(--accent-badge-border)] flex items-center justify-center text-[var(--neon-accent)]">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-thai font-bold text-[var(--text-primary)]">
                      2. สะสม EXP เลเวล &amp; มินิเกมพิเศษ
                    </h3>
                    <p className="text-sm font-thai text-[var(--text-secondary)] leading-relaxed">
                      ทุกบทเรียนและแบบทดสอบที่ผ่านจะได้รับ EXP อัปเลเวล รับเหรียญรางวัล และปลดล็อกมินิเกมพิเศษเพื่อเพิ่มแรงจูงใจในการเรียน
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={160} className="h-full">
                  <div className="h-full p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-sm hover:shadow-md transition-all space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-[var(--accent-badge-bg)] border border-[var(--accent-badge-border)] flex items-center justify-center text-[var(--neon-accent)]">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-thai font-bold text-[var(--text-primary)]">
                      3. ระบบบริหารจัดการสำหรับครูผู้สอน
                    </h3>
                    <p className="text-sm font-thai text-[var(--text-secondary)] leading-relaxed">
                      ครูผู้สอนสามารถติดตามความคืบหน้านักเรียน ดูผลคะแนน จัดการบทเรียน และเปิด-ปิดแบบทดสอบได้อย่างสะดวกและปลอดภัย
                    </p>
                  </div>
                </ScrollReveal>
              </div>

              {/* Bottom Call to Action Banner */}
              <ScrollReveal delay={80} className="mt-14">
                <div className="rounded-3xl bg-gradient-to-r from-sky-500 via-blue-600 to-blue-700 text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-blue-500/20">
                  <div className="space-y-2 text-center md:text-left">
                    <div className="text-xs font-mono font-bold text-sky-100 tracking-wider">
                      START LEARNING TODAY
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-cyber font-bold text-white">
                      พร้อมเริ่มต้นเรียนรู้กับ DBT Center แล้วหรือยัง?
                    </h3>
                    <p className="text-sm sm:text-base text-sky-100 font-thai">
                      สมัครสมาชิกฟรีวันนี้ เพื่อเข้าถึงบทเรียน แบบฝึกหัด และสะสม EXP ได้ทันที
                    </p>
                  </div>
                  <Link
                    href="/register"
                    className="shrink-0 whitespace-nowrap px-6 py-3.5 rounded-xl bg-white hover:bg-sky-50 text-blue-700 font-thai font-bold text-sm sm:text-base shadow-md transition-all active:scale-95 inline-flex items-center gap-2"
                  >
                    <span>สมัครสมาชิกนักเรียน</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
