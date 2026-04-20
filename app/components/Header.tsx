'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/about',        label: 'درباره من' },
  { href: '/researches',   label: 'پژوهش‌ها'  },
  { href: '/projects',     label: 'پروژه‌ها'  },
  { href: '/skills',       label: 'مهارت‌ها'  },
  { href: '/blog',         label: 'وبلاگ'     },
  { href: '/contact-info', label: 'تماس'      },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMenuOpen(false));
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500
          ${scrolled
            ? 'bg-white/75 dark:bg-slate-950/75 backdrop-blur-2xl border-b border-slate-200/60 dark:border-slate-700/40 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.4)]'
            : 'bg-white/40 dark:bg-slate-950/40 backdrop-blur-md border-b border-transparent'
          }`}
      >
        {/* خط گرادیانت بالای هدر */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />

        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* لوگو */}
          <Link href="/" className="group flex items-center gap-2 select-none">
            {/* آیکون کوچک */}
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-md shadow-blue-500/30 group-hover:shadow-blue-500/50 group-hover:scale-105 transition-all duration-300">
              <span className="text-white font-bold text-sm">آ</span>
            </div>
            <span className="font-bold text-lg text-slate-800 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
              آرین عرب نوری
            </span>
          </Link>

          {/* ناوبری دسکتاپ */}
          <nav className="hidden md:flex items-center bg-slate-100/80 dark:bg-slate-800/60 rounded-full px-2 py-1.5 gap-0.5 border border-slate-200/80 dark:border-slate-700/50 backdrop-blur-sm">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`relative px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-300
                  ${isActive(href)
                    ? 'text-white'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100'
                  }`}
              >
                {/* پس‌زمینه لینک فعال */}
                {isActive(href) && (
                  <span className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 shadow-md shadow-blue-500/30" />
                )}
                <span className="relative z-10">{label}</span>
              </Link>
            ))}
          </nav>

          {/* دکمه رزومه + هامبرگر */}
          <div className="flex items-center gap-3">
            {/* دکمه رزومه */}
            <a
              href="/resume.pdf"
              download
              className="hidden md:inline-flex items-center gap-2 relative overflow-hidden
                px-4 py-2 rounded-xl text-sm font-semibold text-white
                bg-gradient-to-r from-blue-600 to-violet-600
                shadow-md shadow-blue-500/25
                hover:shadow-lg hover:shadow-blue-500/40
                hover:scale-[1.03] active:scale-[0.97]
                transition-all duration-300 group"
            >
              {/* shimmer effect */}
              <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-300" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              دانلود رزومه
            </a>

            {/* هامبرگر */}
            <button
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
              className="md:hidden relative w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-xl
                bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700
                hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-200"
            >
              <span className={`w-4.5 h-0.5 bg-slate-700 dark:bg-slate-200 rounded-full transition-all duration-300 origin-center
                ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-4.5 h-0.5 bg-slate-700 dark:bg-slate-200 rounded-full transition-all duration-300
                ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`w-4.5 h-0.5 bg-slate-700 dark:bg-slate-200 rounded-full transition-all duration-300 origin-center
                ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* منوی موبایل — خارج از header تا shadow درست نمایش بده */}
      <div
        className={`md:hidden fixed top-16 inset-x-0 z-40 transition-all duration-300 ease-in-out
          ${menuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-3 pointer-events-none'}`}
      >
        <div className="mx-4 mt-2 rounded-2xl overflow-hidden
          bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl
          border border-slate-200/80 dark:border-slate-700/60
          shadow-xl shadow-slate-900/10 dark:shadow-slate-900/50">

          {/* خط گرادیانت بالا */}
          <div className="h-[2px] bg-gradient-to-r from-blue-500 via-violet-500 to-blue-500" />

          <nav className="flex flex-col p-3 gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                  ${isActive(href)
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
              >
                {/* نقطه اندیکاتور */}
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors
                  ${isActive(href) ? 'bg-white/70' : 'bg-slate-300 dark:bg-slate-600'}`} />
                {label}
              </Link>
            ))}
          </nav>

          {/* دکمه رزومه موبایل */}
          <div className="px-3 pb-3">
            <a
              href="/resume.pdf"
              download
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold text-white
                bg-gradient-to-r from-blue-600 to-violet-600
                shadow-md shadow-blue-500/25 hover:shadow-lg hover:shadow-blue-500/35
                active:scale-[0.98] transition-all duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              دانلود رزومه
            </a>
          </div>
        </div>
      </div>

      {/* overlay برای بستن منو با کلیک بیرون */}
      {menuOpen && (
        <div
          className="md:hidden fixed inset-0 z-30 bg-slate-950/20 backdrop-blur-[1px]"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}
