import Link from 'next/link';

const projectsData = {
  research: [
    {
      id: 1,
      title: "BACASE-SH: Blockchain-based authenticated certificate-less asymmetric searchable encryption",
      category: "مقاله ژورنال",
      year: "منتشر شده",
      description: "طراحی یک سیستم رمزنگاری جستجوپذیر نامتقارن بدون گواهی مبتنی بر بلاکچین، با تمرکز بر حفظ حریم خصوصی و امنیت داده‌ها در سیستم‌های سلامت هوشمند (Smart Healthcare).",
      tags: ["Blockchain", "Cryptography", "Healthcare", "Security"],
      link: "#"
    },
    {
      id: 2,
      title: "A Blockchain-Based Approach for USIM Management in Mobile Networks",
      category: "مقاله کنفرانس",
      year: "1403",
      description: "ارائه رویکردی نوین مبتنی بر فناوری بلاکچین برای مدیریت امن و کارآمد USIM در شبکه‌های ارتباطی سیار.",
      tags: ["Blockchain", "Mobile Networks", "USIM", "Authentication"],
      link: "#"
    },
    {
      id: 3,
      title: "A blockchain based framework for complete secure data outsourcing with malicious behavior prevention",
      category: "مقاله پژوهشی",
      year: "1399",
      description: "توسعه یک چارچوب امن برای برون‌سپاری داده‌ها با استفاده از بلاکچین، به منظور جلوگیری از رفتارهای مخرب و تضمین یکپارچگی اطلاعات.",
      tags: ["Blockchain", "Data Outsourcing", "Security"],
      link: "#"
    },
    {
      id: 4,
      title: "Asymmetric Searchable Encryption with Grant search capability",
      category: "مقاله پژوهشی",
      year: "1398",
      description: "طراحی یک مکانیزم رمزنگاری جستجوپذیر نامتقارن که قابلیت اعطای مجوز جستجو بر روی داده‌های رمزنگاری شده را فراهم می‌کند.",
      tags: ["Searchable Encryption", "Cryptography"],
      link: "#"
    }
  ],
  software: [
    {
      id: 1,
      title: "Web-based Data Evaluation System",
      category: "پروژه نرم‌افزاری",
      year: "پروژه کاری",
      description: "توسعه یک سیستم تحت وب برای ارزیابی و تحلیل داده‌ها از طریق APIهای HTTP با تمرکز بر پرفورمنس و پایداری.",
      tags: ["Web Development", "HTTP API", "Data Analytics"],
      link: "#" 
    },
    {
      id: 2,
      title: "Large Datasets Evaluation Tool",
      category: "ابزار تحلیلی",
      year: "پروژه شخصی",
      description: "طراحی و پیاده‌سازی ابزاری قدرتمند مبتنی بر داده برای ارزیابی و پردازش مجموعه داده‌های بزرگ در زمان واقعی.",
      tags: ["Data Processing", "Software Engineering"],
      link: "#" 
    }
  ]
};

export default function ProjectsPage() {
  return (
    <main dir="rtl" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 min-h-screen overflow-hidden">
      {/* بک‌گراند مدرن (Glow/Mesh Gradient Effect) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-emerald-500/10 dark:bg-emerald-500/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blue-500/10 dark:bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto space-y-20">
        
        {/* هدر صفحه و خلاصه آمار */}
        <section className="text-center space-y-8">
          <div>
            <span className="inline-block py-1 px-3 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-sm font-semibold mb-4 border border-emerald-200 dark:border-emerald-800/50">
              پورتفولیو علمی و فنی
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
              پژوهش‌ها و <span className="text-transparent bg-clip-text bg-gradient-to-l from-emerald-500 to-teal-400">پروژه‌های توسعه</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              مجموعه‌ای از دستاوردهای آکادمیک در حوزه بلاکچین و رمزنگاری، به همراه پروژه‌های توسعه نرم‌افزار و معماری سیستم.
            </p>
          </div>

          {/* باکس آمار برای پر کردن فضای هدر و نمایش حرفه‌ای‌تر */}
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            <div className="flex flex-col items-center p-4 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-200/50 dark:border-slate-800/50 min-w-[140px] shadow-sm">
              <span className="text-3xl font-black text-slate-800 dark:text-white">{projectsData.research.length}+</span>
              <span className="text-sm text-slate-500 dark:text-slate-400 mt-1">مقاله علمی</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-200/50 dark:border-slate-800/50 min-w-[140px] shadow-sm">
              <span className="text-3xl font-black text-slate-800 dark:text-white">{projectsData.software.length}+</span>
              <span className="text-sm text-slate-500 dark:text-slate-400 mt-1">پروژه نرم‌افزاری</span>
            </div>
          </div>
        </section>

        {/* بخش مقالات پژوهشی (که در کد شما فراموش شده بود) */}
        <section>
          <div className="flex items-center gap-4 mb-10 border-b border-slate-200 dark:border-slate-800/80 pb-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-400">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">مقالات پژوهشی</h2>
          </div>

          <div className="space-y-6">
            {projectsData.research.map((paper) => (
              <div key={paper.id} className="group relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-l from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
                
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-semibold px-3 py-1 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 rounded-full border border-blue-100 dark:border-blue-800/50">
                        {paper.category}
                      </span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {paper.year}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white leading-snug" dir="ltr">
                      {paper.title}
                    </h3>
                  </div>
                  
                  <Link href={paper.link} className="shrink-0 inline-flex items-center justify-center p-3 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-blue-500 hover:text-white dark:hover:bg-blue-600 transition-colors">
                    <svg className="w-5 h-5 -rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
                
                <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed mb-6 max-w-4xl">
                  {paper.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {paper.tags.map((tag, index) => (
                    <span key={index} className="text-xs font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/50 px-2.5 py-1 rounded-md transition-colors group-hover:border-blue-200 dark:group-hover:border-blue-900/50">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* بخش پروژه‌های نرم‌افزاری */}
        <section>
          <div className="flex items-center gap-4 mb-10 border-b border-slate-200 dark:border-slate-800/80 pb-4">
            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl text-emerald-600 dark:text-emerald-400">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">پروژه‌های نرم‌افزاری</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projectsData.software.map((project) => (
              <div key={project.id} className="group flex flex-col bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-colors pointer-events-none" />
                
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-semibold px-3 py-1 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 rounded-full border border-emerald-100 dark:border-emerald-800/50 z-10">
                    {project.category}
                  </span>
                  {project.year && (
                     <span className="text-xs font-medium text-slate-400 z-10">{project.year}</span>
                  )}
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 z-10" dir="ltr">
                  {project.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm mb-8 flex-grow leading-relaxed z-10">
                  {project.description}
                </p>
                
                <div className="mt-auto z-10">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/50 px-2 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link href={project.link} className="inline-flex items-center text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors group/link">
                    مشاهده سورس کد
                    <svg className="w-4 h-4 mr-2 transform transition-transform group-hover/link:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
