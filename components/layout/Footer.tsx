import React from 'react';
import Link from 'next/link';
import { GraduationCap, Shield, Sparkles, Terminal } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-[var(--border-color)] bg-[var(--bg-surface)]/95 text-[var(--text-secondary)] mt-auto relative z-10 transition-colors">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          {/* Left: Brand & Short Tagline */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-sm">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span className="font-cyber font-bold text-sm text-[var(--text-primary)] tracking-wide">
                DBT Center
              </span>
            </div>
            <span className="hidden sm:inline text-[var(--border-color)]">|</span>
            <span className="text-xs font-thai text-[var(--text-secondary)] text-center sm:text-left">
              ศูนย์การเรียนรู้หลากหลายวิชาแบบ Interactive
            </span>
            <span className="hidden lg:inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-[var(--accent-badge-text)] bg-[var(--accent-badge-bg)] border border-[var(--accent-badge-border)] px-2.5 py-0.5 rounded-full">
              <Sparkles className="w-3 h-3 text-[var(--neon-accent)]" />
              <span>MULTI-SUBJECT HUB</span>
            </span>
          </div>

          {/* Center / Right: Quick Links & Build Status */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs font-thai">
            <Link href="/subjects" className="hover:text-[var(--neon-accent)] transition-colors font-medium">
              รายวิชาทั้งหมด
            </Link>
            <span className="text-[var(--text-muted)]">•</span>
            <Link href="/profile" className="hover:text-[var(--neon-accent)] transition-colors font-medium">
              โปรไฟล์นักเรียน
            </Link>
            <span className="text-[var(--text-muted)]">•</span>
            <Link
              href="/teacher/login"
              className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors inline-flex items-center gap-1 font-medium"
            >
              <Shield className="w-3.5 h-3.5 text-amber-500" />
              <span>สำหรับครูผู้สอน</span>
            </Link>
            <span className="hidden sm:inline text-[var(--border-color)]">|</span>
            <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
              <span>© 2026 DBT Center</span>
              <span>•</span>
              <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-semibold">
                <Terminal className="w-3 h-3" />
                <span>ONLINE</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
