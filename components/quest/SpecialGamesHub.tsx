'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CharacterConfig } from '@/lib/supabase/types';
import { SuperHtmlRunnerGame } from './SuperHtmlRunnerGame';
import { PcShootingGame } from './PcShootingGame';
import { StudentNav } from '@/components/layout/StudentNav';
import { Footer } from '@/components/layout/Footer';
import {
  Gamepad2,
  ArrowRight,
  Lock,
  Sparkles,
  Heart,
  Crown,
} from 'lucide-react';
import { playSelectSound, stopAllSounds } from '@/lib/sound/sound-manager';

interface SpecialGamesHubProps {
  completedLessonsCount: number;
  totalLessonsCount?: number;
  isTeacher?: boolean;
  characterConfig?: CharacterConfig | null;
  playerName?: string;
  avatarUrl?: string | null;
}

export const SpecialGamesHub: React.FC<SpecialGamesHubProps> = ({
  completedLessonsCount,
  totalLessonsCount = 8,
  isTeacher = false,
  characterConfig,
  playerName = 'นักเรียน',
  avatarUrl = null,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Check URL param or default to 'menu'
  const initialGame = searchParams?.get('game');
  const [activeGame, setActiveGame] = useState<'menu' | 'runner' | 'shooter'>(
    initialGame === 'runner' ? 'runner' : initialGame === 'shooter' ? 'shooter' : 'menu'
  );

  const isUnlockedByProgress = completedLessonsCount >= totalLessonsCount || isTeacher;

  useEffect(() => {
    return () => {
      stopAllSounds();
    };
  }, []);

  const handleSelectGame = (game: 'runner' | 'shooter') => {
    playSelectSound();
    setActiveGame(game);
  };

  const handleBackToMenu = () => {
    playSelectSound();
    setActiveGame('menu');
  };

  // Fullscreen Jump Head Quiz
  if (activeGame === 'runner') {
    return (
      <SuperHtmlRunnerGame
        completedLessonsCount={completedLessonsCount}
        totalLessonsCount={totalLessonsCount}
        isTeacher={isTeacher}
        characterConfig={characterConfig}
        playerName={playerName}
        onBackToMenu={handleBackToMenu}
      />
    );
  }

  // Fullscreen PC Shooting
  if (activeGame === 'shooter') {
    return (
      <PcShootingGame
        characterConfig={characterConfig}
        playerName={playerName}
        onBackToMenu={handleBackToMenu}
      />
    );
  }

  const currentLevel = Math.min(completedLessonsCount * 100, 800);

  // ============================================================================
  // DBT GAME CENTER SELECTION PAGE (UNIFIED BENTO THEME + STUDENT NAV)
  // ============================================================================
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-dark)] text-[var(--text-primary)] select-none transition-colors duration-200 overflow-x-hidden">
      {/* Unified Left Icon Rail (Desktop) + Top/Bottom Nav (Mobile) */}
      <StudentNav
        username={playerName}
        level={currentLevel}
        avatarUrl={avatarUrl}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 pb-24 md:pb-8 flex flex-col justify-center">
        {/* Title Banner */}
        <div className="text-center space-y-2 mb-6 sm:mb-7">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[var(--accent-badge-bg)] border border-[var(--accent-badge-border)] text-[var(--accent-badge-text)] text-xs font-mono font-bold">
            <Gamepad2 className="w-3.5 h-3.5 text-[var(--neon-accent)]" />
            <span>DBT GAME CENTER • ศูนย์รวมมินิเกมพิเศษ</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-cyber font-extrabold text-[var(--text-primary)] tracking-tight">
            DBT Game Center
          </h1>

          <p className="text-xs sm:text-sm font-thai text-[var(--text-secondary)] max-w-lg mx-auto">
            เลือกมินิเกมที่ต้องการเล่น รองรับทั้งคอมพิวเตอร์และโทรศัพท์มือถือ
          </p>

          {!isUnlockedByProgress && (
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-500/40 text-amber-700 dark:text-amber-300 text-xs font-thai font-semibold">
                <Lock className="w-3.5 h-3.5" />
                <span>ผ่านแล้ว {completedLessonsCount}/{totalLessonsCount} บทเรียน (โหมดทดลองเล่นเปิดใช้งานอยู่)</span>
              </span>
            </div>
          )}
        </div>

        {/* Dual Game Cards Grid (100% Responsive: 1 col mobile, 2 cols tablet/desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 w-full max-w-4xl mx-auto">
          {/* GAME 1: JUMP HEAD QUIZ */}
          <button
            type="button"
            onClick={() => handleSelectGame('runner')}
            className="group text-left rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--neon-accent)] p-4 sm:p-5 flex flex-col justify-between gap-4 transition-all duration-200 shadow-sm hover:shadow-lg hover:-translate-y-1 cursor-pointer active:scale-[0.99]"
          >
            <div className="space-y-3.5 w-full">
              {/* Top Meta Row */}
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-badge-bg)] border border-[var(--accent-badge-border)] text-[var(--accent-badge-text)] font-mono text-[10px] font-bold">
                  GAME 01 • HTML RUNNER
                </span>
                <span className="flex items-center gap-1 text-[11px] font-mono font-bold text-rose-500">
                  <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                  <span>3 HEARTS</span>
                </span>
              </div>

              {/* Real Game Cover Image */}
              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[var(--border-color)] bg-slate-900">
                <img
                  src="/images/games/jump-head-cover.jpg"
                  alt="Jump Head Quiz Cover"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Title & Description */}
              <div className="space-y-1">
                <h2 className="text-lg sm:text-xl font-cyber font-extrabold text-[var(--text-primary)] group-hover:text-[var(--neon-accent)] transition-colors">
                  JUMP HEAD QUIZ
                </h2>
                <p className="text-xs font-thai font-bold text-[var(--neon-accent)]">
                  โหม่งบล็อกตอบคำถาม HTML5
                </p>
                <p className="text-xs font-thai text-[var(--text-secondary)] leading-relaxed">
                  วิ่งกระโดดโหม่งกล่องคำตอบ HTML 5 ด่านย่อยสุดมันส์ มีระบบ 3 หัวใจและตัวช่วยคำใบ้แท็ก
                </p>
              </div>
            </div>

            {/* Bottom Tags & Play Button */}
            <div className="pt-3 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-2 w-full">
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2.5 py-1 rounded-full bg-[var(--accent-badge-bg)] text-[var(--accent-badge-text)] text-[10px] font-thai font-semibold">
                  5 ด่าน Checkpoint
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[var(--accent-badge-bg)] text-[var(--text-secondary)] text-[10px] font-thai font-medium">
                  รองรับมือถือ 100%
                </span>
              </div>

              <span className="min-h-[40px] px-4 py-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white font-thai font-bold text-xs inline-flex items-center gap-1.5 shadow-sm group-hover:brightness-105 transition-all">
                <span className="text-white">เข้าเล่นเกม</span>
                <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </button>

          {/* GAME 2: PC SHOOTING */}
          <button
            type="button"
            onClick={() => handleSelectGame('shooter')}
            className="group text-left rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--neon-accent)] p-4 sm:p-5 flex flex-col justify-between gap-4 transition-all duration-200 shadow-sm hover:shadow-lg hover:-translate-y-1 cursor-pointer active:scale-[0.99]"
          >
            <div className="space-y-3.5 w-full">
              {/* Top Meta Row */}
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-badge-bg)] border border-[var(--accent-badge-border)] text-[var(--accent-badge-text)] font-mono text-[10px] font-bold">
                  GAME 02 • 2D ACTION SHOOTER
                </span>
                <span className="flex items-center gap-1 text-[11px] font-mono font-bold text-amber-500">
                  <Crown className="w-3.5 h-3.5 text-amber-500" />
                  <span>5 STAGES + BOSS</span>
                </span>
              </div>

              {/* Real Game Cover Image */}
              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[var(--border-color)] bg-slate-900">
                <img
                  src="/images/games/pc-shooting-cover.jpg"
                  alt="PC Shooting Cover"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Title & Description */}
              <div className="space-y-1">
                <h2 className="text-lg sm:text-xl font-cyber font-extrabold text-[var(--text-primary)] group-hover:text-[var(--neon-accent)] transition-colors">
                  PC SHOOTING
                </h2>
                <p className="text-xs font-thai font-bold text-[var(--neon-accent)]">
                  ปกป้องฐานคอมพิวเตอร์จากเหล่าไวรัส!
                </p>
                <p className="text-xs font-thai text-[var(--text-secondary)] leading-relaxed">
                  ควบคุมตัวละครเดินยิงสกัดไวรัส 4 ชนิด อัพเกรดอาวุธ ปลดล็อกสกิลโล่ &amp; กระสุนระเบิด และโค่น Golden Boss!
                </p>
              </div>
            </div>

            {/* Bottom Tags & Play Button */}
            <div className="pt-3 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-2 w-full">
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2.5 py-1 rounded-full bg-[var(--accent-badge-bg)] text-[var(--accent-badge-text)] text-[10px] font-thai font-semibold">
                  5 Stages • 4 ชนิดไวรัส
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[var(--accent-badge-bg)] text-[var(--text-secondary)] text-[10px] font-thai font-medium">
                  สกิล Q/F &amp; มือถือแนวนอน
                </span>
              </div>

              <span className="min-h-[40px] px-4 py-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white font-thai font-bold text-xs inline-flex items-center gap-1.5 shadow-sm group-hover:brightness-105 transition-all">
                <span className="text-white">เข้าเล่นเกม</span>
                <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </button>
        </div>
      </main>

      <div className="hidden md:block">
        <Footer />
      </div>
    </div>
  );
};
