import React from 'react';

// --- Icon Components (Inline SVGs) ---
const BookOpenIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
  </svg>
);

const BriefcaseIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
  </svg>
);

const CalendarIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const ChevronLeftIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="15 18 9 12 15 6"></polyline>
  </svg>
);

const GraduationCapIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
    <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
  </svg>
);

const AwardIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="8" r="7"></circle>
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
  </svg>
);

const HeartHandshakeIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
    <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08v0c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"></path>
    <path d="m18 15-2-2"></path>
    <path d="m15 18-2-2"></path>
  </svg>
);

// --- Data ---
const aboutData = {
  introduction: {
    title: "درباره من",
    bio: "من یک پژوهشگر و توسعه‌دهنده با تمرکز بر حوزه بلاکچین، امنیت و هوش مصنوعی هستم. با سابقه فعالیت در پروژه‌های سطح ملی و تحقیقات آکادمیک، همواره به دنبال یادگیری و پیاده‌سازی تکنولوژی‌های لبه دانش می‌باشم."
  },
  experience: [
    {
      id: 1,
      role: "کارشناس بلاکچین",
      organization: "ارتباطات سیار ایران - همراه اول",
      date: "فروردین 1402 تا دی 1402",
      tasks: [
        "تهیه پروپوزال باشگاه مشتریان مبتنی بر بلاکچین",
        "توسعه کیف پول بلاکچین کنسرسیومی همراه اول",
        "پروژه توکن همراه اول",
        "تحقیق روی پروژه اتریوم 2",
        "پروژه نظرسنجی کارکنان ناشناس"
      ]
    },
    {
      id: 2,
      role: "محقق امنیت",
      organization: "مرکز آپای دانشگاه گیلان",
      date: "آبان 1395 تا شهریور 1400",
      tasks: [
        "تست نفوذ",
        "تهیه مستند ارزیابی امنیت برنامه‌های مبتنی بر اندروید و جرم‌یابی در اندروید",
        "مستند بازیابی داده‌های پایگاه داده (HTTPS)",
        "مقایسه و امتیازدهی به ابزارهای ارزیابی ارتباطات امن",
        "همکاری در پروژه هوشمندسازی جرثقیل منگان منطقه آزاد انزلی",
        "برگزاری کارگاه‌های امنیت در وب، امداد و جرم‌یابی، امنیت سازمانی و پایگاه داده"
      ]
    }
  ],
  education: [
    { id: 1, degree: "دکتری مهندسی کامپیوتر - نرم‌افزار", university: "دانشگاه تربیت مدرس", date: "از 1400", gpa: "18.5" },
    { id: 2, degree: "کارشناسی ارشد مهندسی کامپیوتر - نرم‌افزار", university: "دانشگاه گیلان", date: "1394 تا 1397", gpa: "16.66" },
    { id: 3, degree: "کارشناسی مهندسی فناوری اطلاعات (IT)", university: "دانشگاه آزاد اسلامی", date: "1389 تا 1393", gpa: "17.35" }
  ],
  courses: [
    { id: 1, title: "Blockchain: Foundations and Use Cases", org: "Coursera", duration: "10 ساعت", year: "1404" },
    { id: 2, title: "Generative and Agentic AI", org: "Coursera", duration: "13 ساعت", year: "1404" },
    { id: 3, title: "Generative AI and Blockchain", org: "Coursera", duration: "13 ساعت", year: "1404" },
    { id: 4, title: "Deep Dive into Cryptography", org: "Coursera", duration: "15 ساعت", year: "1404" },
    { id: 5, title: "Blockchain Basics", org: "Coursera", duration: "15 ساعت", year: "1404" },
    { id: 6, title: "GenAI for Algorithmic Trading", org: "Coursera", duration: "3 ساعت", year: "1404" },
    { id: 7, title: "Smart Contracts", org: "Coursera", duration: "17 ساعت", year: "1404" },
    { id: 8, title: "Fundamentals of Blockchain Architecture", org: "Coursera", duration: "21 ساعت", year: "1404" },
    { id: 9, title: "Number Theory and Cryptography", org: "Coursera", duration: "16 ساعت", year: "1404" },
    { id: 10, title: "نهمین کمپ استارتاپ دیجی نکست", org: "دیجی نکست", duration: "2 ماه", year: "1403" },
    { id: 11, title: "یادگیری عمیق و بینایی ماشین در پایتون", org: "مدارس میان‌رشته‌ای", duration: "21 ساعت", year: "1403" },
    { id: 12, title: "مدرسه کارآفرینی", org: "دانشگاه تربیت مدرس", duration: "10 هفته", year: "1402" },
    { id: 13, title: "توکنومیکس", org: "آکادمی همراه", duration: "30 ساعت", year: "1401" },
    { id: 14, title: "کوئری‌نویسی در SQL Server", org: "نیک آموز", duration: "45 ساعت", year: "1399" },
    { id: 15, title: "Performance & Tuning در SQL Server", org: "نیک آموز", duration: "75 ساعت", year: "1399" },
    { id: 16, title: "Cryptography 1", org: "Coursera", duration: "30 ساعت", year: "1396" }
  ],
  awards: [
    "پژوهشگر برتر دانشجویی رشته مهندسی کامپیوتر دانشگاه گیلان (1396)",
    "برگزیده جشنواره خوارزمی منطقه 14 در رشته ریاضی (1387)",
    "رتبه تک رقمی (7) کنکور دکتری رشته رایانش امن و شبکه (1399)",
    "رتبه 21 کنکور دکتری کامپیوتر (1400)"
  ],
  volunteers: [
    "داوری مقاله در ژورنال ISI Q1: Computers & electrical engineering",
    "داوری مقاله در ژورنال ISI Q1: Journal of industrial information integration",
    "داوری مقاله در ژورنال ISI Q2: Peer-to-Peer Networking and Applications",
    "استاد حل تمرین درس رمزنگاری دانشگاه تربیت مدرس (1400 تا 1405)",
    "استاد حل تمرین درس رایانش ابری دانشگاه تربیت مدرس (سال تحصیلی: 1402)",
    "کادر اجرایی انجمن رمز ایران (1403)"
  ]
};

export default function AboutPage() {
  return (
    <main dir="rtl" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 min-h-screen font-sans">
      <div className="max-w-5xl mx-auto space-y-20">
        
        {/* Hero Section */}
        <section className="text-center space-y-6">
          <div className="inline-block p-3 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
            <BookOpenIcon size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {aboutData.introduction.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            {aboutData.introduction.bio}
          </p>
        </section>

        {/* Experience Section */}
        <section>
          <div className="flex items-center gap-3 mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
            <BriefcaseIcon className="text-blue-600 dark:text-blue-400" size={28} />
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">سوابق شغلی</h2>
          </div>
          <div className="relative border-r-2 border-slate-200 dark:border-slate-800 pr-6 md:pr-10 space-y-12">
            {aboutData.experience.map((exp) => (
              <div key={exp.id} className="relative">
                <div className="absolute right-0 top-2 w-5 h-5 bg-blue-500 rounded-full -mr-[35px] md:-mr-[51px] border-4 border-slate-50 dark:border-slate-950 ring-2 ring-blue-500/30"></div>
                
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-200/20 dark:shadow-none hover:border-blue-500/30 transition-all duration-300">
                  <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{exp.role}</h3>
                      <p className="text-blue-600 dark:text-blue-400 font-medium">{exp.organization}</p>
                    </div>
                    <span className="flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-full w-fit">
                      <CalendarIcon size={16} />
                      {exp.date}
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {exp.tasks.map((task, index) => (
                      <li key={index} className="flex items-start gap-2 text-slate-700 dark:text-slate-300 leading-relaxed">
                        <ChevronLeftIcon className="text-blue-500 shrink-0 mt-1" size={18} />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section>
          <div className="flex items-center gap-3 mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
            <GraduationCapIcon className="text-blue-600 dark:text-blue-400" size={28} />
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">سوابق تحصیلی</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aboutData.education.map((edu) => (
              <div key={edu.id} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-xl shadow-slate-200/20 dark:shadow-none hover:-translate-y-1 transition-transform duration-300">
                <span className="inline-block text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-full mb-4">
                  {edu.date}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-tight">
                  {edu.degree}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">{edu.university}</p>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                  <span className="text-sm text-slate-500 dark:text-slate-400">معدل</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{edu.gpa}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Courses Section */}
        <section>
          <div className="flex items-center gap-3 mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
            <BookOpenIcon className="text-blue-600 dark:text-blue-400" size={28} />
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">دوره‌های آموزشی</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {aboutData.courses.map((course) => (
              <div key={course.id} className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 hover:border-blue-500/50 transition-colors">
                <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {course.title}
                </h3>
                <div className="flex justify-between items-center text-sm text-slate-500 dark:text-slate-400">
                  <span className="font-medium bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">{course.org}</span>
                  <div className="flex gap-2">
                    <span>{course.duration}</span>
                    <span>•</span>
                    <span>{course.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">
          {/* Awards Section */}
          <section>
            <div className="flex items-center gap-3 mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
              <AwardIcon className="text-yellow-500" size={28} />
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">جوایز و افتخارات</h2>
            </div>
            <ul className="space-y-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl shadow-xl shadow-slate-200/20 dark:shadow-none">
              {aboutData.awards.map((award, index) => (
                <li key={index} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-2.5 shrink-0"></div>
                  <span className="leading-relaxed">{award}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Volunteers Section */}
          <section>
            <div className="flex items-center gap-3 mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
              <HeartHandshakeIcon className="text-red-500" size={28} />
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">فعالیت‌های داوطلبانه</h2>
            </div>
            <ul className="space-y-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl shadow-xl shadow-slate-200/20 dark:shadow-none">
              {aboutData.volunteers.map((vol, index) => (
                <li key={index} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2.5 shrink-0"></div>
                  <span className="leading-relaxed">{vol}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

      </div>
    </main>
  );
}
