"use client";

export default function VisitorStats() {
  const stats = {
    online: 12,
    today: 345,
    yesterday: 298,
    thisMonth: 8450,
    total: 124850,
  };

  const formatNumber = (num: number) => num.toLocaleString("fa-IR");

  return (
    <div className="w-full bg-white/60 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-zinc-200/80 dark:border-zinc-800 shadow-sm p-3 transition-all hover:shadow-md">
      
      {/* هدر */}
      <div className="flex items-center gap-1.5 mb-3 pb-2 border-b border-zinc-100 dark:border-zinc-800/80 text-zinc-700 dark:text-zinc-200">
        <svg className="w-3.5 h-3.5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v18h18" />
          <path d="M18 17V9" />
          <path d="M13 17V5" />
          <path d="M8 17v-3" />
        </svg>
        <h3 className="font-bold text-[11px] tracking-wider uppercase">آمار بازدید</h3>
      </div>

      {/* بخش کاربران آنلاین (ردیف اختصاصی برجسته) */}
      <div className="mb-2 flex items-center justify-between bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 rounded-lg p-2">
        <div className="flex items-center gap-1.5">
          <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">کاربران آنلاین</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
            {formatNumber(stats.online)}
          </span>
        </div>
      </div>

      {/* گرید فشرده ۲ در ۲ برای سایر آمار */}
      <div className="grid grid-cols-2 gap-2">
        
        {/* امروز */}
        <div className="bg-zinc-50 dark:bg-zinc-800/40 rounded-lg p-2 flex items-center justify-between border border-zinc-100/50 dark:border-zinc-700/30">
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 dark:text-zinc-400">امروز</span>
            <span className="text-sm font-bold text-zinc-800 dark:text-zinc-100">{formatNumber(stats.today)}</span>
          </div>
          <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
          </svg>
        </div>

        {/* دیروز */}
        <div className="bg-zinc-50 dark:bg-zinc-800/40 rounded-lg p-2 flex items-center justify-between border border-zinc-100/50 dark:border-zinc-700/30">
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 dark:text-zinc-400">دیروز</span>
            <span className="text-sm font-bold text-zinc-800 dark:text-zinc-100">{formatNumber(stats.yesterday)}</span>
          </div>
          <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        </div>

        {/* این ماه */}
        <div className="bg-zinc-50 dark:bg-zinc-800/40 rounded-lg p-2 flex items-center justify-between border border-zinc-100/50 dark:border-zinc-700/30">
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 dark:text-zinc-400">این ماه</span>
            <span className="text-sm font-bold text-zinc-800 dark:text-zinc-100">{formatNumber(stats.thisMonth)}</span>
          </div>
          <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
            <line x1="16" x2="16" y1="2" y2="6" />
            <line x1="8" x2="8" y1="2" y2="6" />
            <line x1="3" x2="21" y1="10" y2="10" />
          </svg>
        </div>

        {/* کل */}
        <div className="bg-indigo-50/50 dark:bg-indigo-500/5 rounded-lg p-2 flex items-center justify-between border border-indigo-100 dark:border-indigo-500/10">
          <div className="flex flex-col">
            <span className="text-[10px] text-indigo-600/70 dark:text-indigo-400/70">کل بازدید</span>
            <span className="text-sm font-black text-indigo-600 dark:text-indigo-400">{formatNumber(stats.total)}</span>
          </div>
          <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="2" x2="22" y1="12" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
        </div>

      </div>
    </div>
  );
}
