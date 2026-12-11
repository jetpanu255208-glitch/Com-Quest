import type { Metadata } from 'next';
import { Prompt, Chakra_Petch, Press_Start_2P } from 'next/font/google';
import { AmbientCyberBackground } from '@/components/layout/AmbientCyberBackground';
import { SmartLoadingGuard } from '@/components/layout/SmartLoadingGuard';
import './globals.css';

const promptFont = Prompt({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['thai', 'latin'],
  variable: '--font-prompt',
  display: 'swap',
});

const chakraPetch = Chakra_Petch({
  weight: ['400', '500', '600', '700'],
  subsets: ['thai', 'latin'],
  variable: '--font-chakra',
  display: 'swap',
});

const pressStart2P = Press_Start_2P({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-pixel',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DBT Center — ศูนย์การเรียนรู้หลากหลายวิชาแบบ Interactive',
  description:
    'DBT Center แพลตฟอร์มการเรียนรู้สมัยใหม่สำหรับนักเรียน รวมหลากหลายรายวิชา แบบฝึกหัดโต้ตอบ เก็บ EXP อัปเลเวล และมินิเกมเสริมทักษะ',
  keywords: ['DBT Center', 'แพลตฟอร์มการเรียนรู้', 'เรียนออนไลน์', 'วิชาคอมพิวเตอร์', 'HTML', 'Gamification', 'EdTech'],
  icons: {
    icon: [
      { url: '/icon.svg?v=3', type: 'image/svg+xml' },
      { url: '/favicon.ico?v=3', sizes: '32x32' },
    ],
    shortcut: '/icon.svg?v=3',
    apple: '/icon.svg?v=3',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="th"
      className={`${promptFont.variable} ${chakraPetch.variable} ${pressStart2P.variable} light theme-cyan`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var theme = localStorage.getItem('dbt_center_theme');
                var accent = localStorage.getItem('dbt_center_accent');

                if (theme === 'dark') {
                  document.documentElement.classList.remove('light');
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.add('light');
                  document.documentElement.classList.remove('dark');
                }

                if (accent === 'pink') {
                  document.documentElement.classList.remove('theme-cyan');
                  document.documentElement.classList.add('theme-pink');
                } else {
                  document.documentElement.classList.add('theme-cyan');
                  document.documentElement.classList.remove('theme-pink');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased selection:bg-sky-500 selection:text-white relative">
        <AmbientCyberBackground />
        <SmartLoadingGuard />
        <div className="relative z-10 flex-1 flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
