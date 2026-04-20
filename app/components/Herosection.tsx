'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

function HeroBackground() {
  return (
    // حذف -z-10 و استفاده از z-0
    <div className="absolute inset-0 z-0 overflow-hidden">
      {/* بقیه کدهای این بخش بدون تغییر می‌ماند */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/60" />

      {/* SVG Grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.35]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#6366f1" strokeWidth="0.5" />
          </pattern>
          <radialGradient id="grid-fade" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </radialGradient>
          <mask id="grid-mask">
            <rect width="100%" height="100%" fill="white" />
            <rect width="100%" height="100%" fill="url(#grid-fade)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" mask="url(#grid-mask)" />
      </svg>

      {/* Glowing orbs */}
      <div
        className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-blue-400/20 blur-[100px]"
        style={{ animation: 'orb-1 12s ease-in-out infinite' }}
      />
      <div
        className="absolute bottom-[-15%] left-[-5%] w-[450px] h-[450px] rounded-full bg-indigo-500/15 blur-[100px]"
        style={{ animation: 'orb-2 15s ease-in-out infinite' }}
      />
      <div
        className="absolute top-[40%] left-[30%] w-[300px] h-[300px] rounded-full bg-violet-400/10 blur-[80px]"
        style={{ animation: 'orb-3 10s ease-in-out infinite' }}
      />

      {/* Dot accent top-left */}
      <svg className="absolute top-10 left-10 opacity-20" width="120" height="120" viewBox="0 0 120 120">
        {Array.from({ length: 5 }).map((_, row) =>
          Array.from({ length: 5 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={col * 24 + 12}
              cy={row * 24 + 12}
              r="2"
              fill="#6366f1"
            />
          ))
        )}
      </svg>

      {/* Dot accent bottom-right */}
      <svg className="absolute bottom-10 right-10 opacity-20" width="120" height="120" viewBox="0 0 120 120">
        {Array.from({ length: 5 }).map((_, row) =>
          Array.from({ length: 5 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={col * 24 + 12}
              cy={row * 24 + 12}
              r="2"
              fill="#6366f1"
            />
          ))
        )}
      </svg>

      {/* Diagonal line accent */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="diag" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="60" stroke="#4f46e5" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#diag)" />
      </svg>

      {/* Top edge glow line */}
      <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent" />
      <div className="absolute top-0 left-1/4 right-1/4 h-8 bg-gradient-to-b from-blue-400/10 to-transparent" />
    </div>
  );
}

export default function Hero() {
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = badgeRef.current;
    if (!el) return;
    el.animate(
      [{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 600, easing: 'ease-out', fill: 'forwards' }
    );
  }, []);

  return (
    <section className="relative overflow-hidden">
      <HeroBackground />

      {/* اضافه کردن relative و z-10 به کانتینر محتوا */}
      <div className="relative z-10 container mx-auto px-6 py-24 max-w-6xl flex flex-col-reverse md:flex-row items-center gap-16">

        {/* ... بقیه کدهای محتوا (عکس و متن) بدون تغییر ... */}
        
        {/* Profile Image */}
        <div className="flex-shrink-0 flex justify-center w-full md:w-auto">
          <div className="relative group">
            <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-500 opacity-20 blur-xl group-hover:opacity-35 transition-opacity duration-500" />
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 opacity-30 animate-pulse" />
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-1 bg-gradient-to-br from-blue-400 to-indigo-600 shadow-2xl shadow-blue-500/30">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-white">
                <Image
                  src="/images/arianarabnouri.png"
                  alt="آرین عرب نوری"
                  fill
                  className="object-cover rounded-full"
                  priority
                />
              </div>
            </div>
            <div className="absolute -bottom-3 -left-3 md:-left-6 bg-white rounded-2xl px-4 py-2.5 shadow-xl shadow-slate-200/80 border border-slate-100 flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">آماده همکاری</span>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="flex-1 space-y-7 text-right w-full">
          <div ref={badgeRef} className="opacity-0 inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-blue-200/70 text-blue-700 rounded-full text-sm font-semibold shadow-sm">
            <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            پژوهشگر و مهندس نرم‌افزار
          </div>

          <div className="space-y-2">
            <p className="text-slate-500 text-lg font-medium tracking-wide">سلام، من</p>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-slate-900">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                آرین عرب نوری
              </span>
            </h1>
            <p className="text-xl md:text-2xl font-semibold text-slate-600">هستم.</p>
          </div>

          <p className="text-base md:text-lg text-slate-500 leading-relaxed max-w-xl">
            متخصص در حوزه{' '}
            <span className="font-semibold text-slate-700 bg-blue-50 px-1.5 py-0.5 rounded-md">بلاک‌چین (Web3)</span>،{' '}
            <span className="font-semibold text-slate-700 bg-indigo-50 px-1.5 py-0.5 rounded-md">هوش مصنوعی مولد (GenAI)</span>{' '}
            و{' '}
            <span className="font-semibold text-slate-700 bg-purple-50 px-1.5 py-0.5 rounded-md">امنیت داده</span>.
            تمرکز من بر توسعه سیستم‌های غیرمتمرکز، رمزنگاری پیشرفته و پیوند AI با بازارهای مالی است.
          </p>

          <div className="flex flex-wrap gap-2 justify-end">
            {['Searchable Encryption', 'Smart Contracts', 'GenAI', 'DeFi', 'Zero-Knowledge'].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-medium bg-white/70 backdrop-blur-sm text-slate-600 rounded-full border border-slate-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-colors cursor-default shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 pt-2 justify-end">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5 active:translate-y-0"
            >
              خواندن مقالات
              <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <Link
              href="/contact-info"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/80 backdrop-blur-sm text-slate-700 border border-slate-200 font-semibold rounded-xl hover:bg-white hover:border-slate-300 hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-sm"
            >
              ارتباط با من
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
