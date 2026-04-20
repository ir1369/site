"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import VisitorStats from './VisitorStats';

// --- ویجت‌های محتوایی (Contextual Widgets) ---

// 1. ویجت صفحه اصلی و درباره من
const ProfileWidget = () => (
  <div className="space-y-6">
    <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-700/50">
      <h3 className="text-sm font-bold text-zinc-900 dark:text-white mb-2">وضعیت فعلی</h3>
      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
        در حال توسعه پروژه‌های متن‌باز و پژوهش در زمینه تجربه کاربری. آماده برای همکاری در پروژه‌های جذاب!
      </p>
    </div>
    <div className="space-y-2">
      <h3 className="text-sm font-bold text-zinc-900 dark:text-white px-1">دسترسی سریع</h3>
      <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium rounded-xl transition-colors">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        دانلود رزومه (PDF)
      </button>
    </div>
  </div>
);

// 2. ویجت صفحه پروژه‌ها (فیلترها)
const ProjectsFilterWidget = () => {
  const filters = ['همه پروژه‌ها', 'React / Next.js', 'طراحی UI/UX', 'پژوهش‌ها'];
  return (
    <div className="space-y-3">
      <h3 className="text-xs font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-4 px-1">
        فیلتر پروژه‌ها
      </h3>
      <div className="flex flex-col gap-1.5">
        {filters.map((filter, index) => (
          <label key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800/50 cursor-pointer transition-colors text-sm text-zinc-700 dark:text-zinc-300">
            <input type="radio" name="projectFilter" className="w-4 h-4 text-indigo-500 bg-zinc-100 border-zinc-300 focus:ring-indigo-500 dark:focus:ring-indigo-600 dark:ring-offset-zinc-800 focus:ring-2 dark:bg-zinc-700 dark:border-zinc-600" defaultChecked={index === 0} />
            <span>{filter}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

// 3. ویجت صفحه وبلاگ (دسته‌بندی و تگ‌ها)
const BlogWidget = () => (
  <div className="space-y-6">
    <div>
      <h3 className="text-xs font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-4 px-1">
        دسته‌بندی‌ها
      </h3>
      <ul className="space-y-1 text-sm">
        {['توسعه فرانت‌اند', 'تجربه کاربری (UX)', 'هوش مصنوعی', 'روزمره‌های یک برنامه‌نویس'].map((cat, i) => (
          <li key={i}>
            <Link href={`/blog?category=${i}`} className="block py-2 px-3 rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors">
              {cat}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </div>
);


export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // تابعی برای رندر محتوای داینامیک بر اساس مسیر
  const renderContextualContent = () => {
    if (pathname.startsWith('/projects')) return <ProjectsFilterWidget />;
    if (pathname.startsWith('/blog')) return <BlogWidget />;
    // دیفالت برای صفحه اصلی، درباره من و تماس
    return <ProfileWidget />; 
  };

  if (!mounted) return null;

  return (
    <>
      {/* هدر موبایل (فقط برای باز کردن سایدبار در گوشی) */}
      <div className="md:hidden fixed top-0 right-0 w-full bg-white/80 dark:bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-200 dark:border-zinc-800 z-50 flex items-center justify-between p-4 shadow-sm transition-colors">
        <span className="font-extrabold text-lg bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
          آرین عرب نوری
        </span>
        <button onClick={() => setIsOpen(!isOpen)} className="text-zinc-600 dark:text-zinc-300 hover:text-indigo-500 p-1">
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* پس‌زمینه تاریک موبایل */}
      <div className={`fixed inset-0 bg-zinc-900/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setIsOpen(false)}></div>

      {/* سایدبار اصلی */}
      <aside className={`fixed top-0 right-0 h-full bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl border-l border-zinc-200 dark:border-zinc-800 transition-all duration-400 ease-out z-50 w-72 shadow-2xl md:shadow-none pt-16 md:pt-0
        ${isOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}`}>
        
        <div className="flex flex-col h-full">
          
          {/* هدر ثابت سایدبار (مینی پروفایل) */}
          <div className="p-6 border-b border-zinc-100 dark:border-zinc-800/50 flex items-center gap-4">
             <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 p-0.5 flex-shrink-0">
              <div className="w-full h-full rounded-[10px] bg-white dark:bg-zinc-900 flex items-center justify-center">
                <span className="text-sm font-bold text-indigo-500">آ.ع</span>
              </div>
            </div>
            <div>
              <h2 className="text-base font-black text-zinc-900 dark:text-white tracking-tight">آرین عرب نوری</h2>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-0.5">توسعه‌دهنده ارشد / طراح</p>
            </div>
          </div>

          {/* محتوای متغیر (Contextual Content) */}
          <div className="flex-grow py-8 px-6 overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-200 dark:scrollbar-thumb-zinc-800">
            {renderContextualContent()}
          </div>

          {/* فوتر سایدبار */}
          <div className="mt-auto p-4 border-t border-zinc-100 dark:border-zinc-800/50 bg-zinc-50/50 dark:bg-zinc-900/20">
            <VisitorStats />
          </div>
          
        </div>
      </aside>
    </>
  );
}
