'use client';

import React, { useState } from 'react';

// === داده‌های مهارت‌ها همراه با آیکون‌های SVG خالص ===
const skillsData = [
  {
    category: "Blockchain & Web3",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-blue-500">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>
      </svg>
    ),
    items: [
      { name: "Smart Contracts / Solidity", level: 95, label: "پیشرفته" },
      { name: "Web3 & DeFi & Tokenization", level: 90, label: "پیشرفته" },
      { name: "Cryptography", level: 95, label: "پیشرفته" },
      { name: "Hardhat", level: 85, label: "پیشرفته" },
    ]
  },
  {
    category: "Artificial Intelligence",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-purple-500">
        <path d="M12 4.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-1.98 3 2.5 2.5 0 0 0-1.32 4.24 3 3 0 0 0 .34 5.58 2.5 2.5 0 0 0 2.96 3.08 2.5 2.5 0 0 0 4.91.05L12 20V4.5Z"></path><path d="M16 8V5c0-1.1.9-2 2-2"></path><path d="M12 13h4"></path><path d="M12 18h6a2 2 0 0 1 2 2v1"></path><circle cx="18" cy="13" r="2"></circle><circle cx="18" cy="5" r="2"></circle>
      </svg>
    ),
    items: [
      { name: "AI Tools (Cursor, Copilot, n8n)", level: 95, label: "پیشرفته" },
      { name: "Prompt Engineering", level: 95, label: "پیشرفته" },
      { name: "AI Libs (Langchain, TensorFlow)", level: 90, label: "پیشرفته" },
      { name: "Data Science (Pandas, Numpy, SKLearn)", level: 90, label: "پیشرفته" },
    ]
  },
  {
    category: "Frontend & Backend",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-emerald-500">
        <polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>
      </svg>
    ),
    items: [
      { name: "JavaScript / React.js / Next.js", level: 95, label: "پیشرفته" },
      { name: "Node.js / Nest.js", level: 90, label: "پیشرفته" },
      { name: "Python / Django", level: 75, label: "متوسط" },
    ]
  },
  {
    category: "Database & DevOps & Security",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-orange-500">
        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
      </svg>
    ),
    items: [
      { name: "Neo4j (Graph DB)", level: 90, label: "پیشرفته" },
      { name: "MongoDB", level: 85, label: "پیشرفته" },
      { name: "PostgreSQL / SQL Server", level: 75, label: "متوسط" },
      { name: "Git / Docker", level: 85, label: "پیشرفته/متوسط" },
      { name: "Security+", level: 70, label: "متوسط" },
    ]
  }
];

// === داده‌های دوره‌های آموزشی ===
const coursesData = [
  { title: "Generative and Agentic AI", platform: "Coursera", duration: "13 ساعت", year: "1404" },
  { title: "Generative AI and Blockchain", platform: "Coursera", duration: "13 ساعت", year: "1404" },
  { title: "Blockchain: Foundations and Use Cases", platform: "Coursera", duration: "10 ساعت", year: "1404" },
  { title: "Deep Dive into Cryptography", platform: "Coursera", duration: "15 ساعت", year: "1404" },
  { title: "Smart Contracts", platform: "Coursera", duration: "17 ساعت", year: "1404" },
  { title: "Fundamentals of Blockchain Architecture", platform: "Coursera", duration: "21 ساعت", year: "1404" },
  { title: "Number Theory and Cryptography", platform: "Coursera", duration: "16 ساعت", year: "1404" },
  { title: "GenAI for Algorithmic Trading", platform: "Coursera", duration: "3 ساعت", year: "1404" },
  { title: "نهمین کمپ استارتاپ", platform: "دیجی نکست", duration: "2 ماه", year: "1403" },
  { title: "یادگیری عمیق و بینایی ماشین", platform: "مدارس میان رشته‌ای", duration: "21 ساعت", year: "1403" },
  { title: "مدرسه کارآفرینی", platform: "دانشگاه تربیت مدرس", duration: "10 هفته", year: "1402" },
  { title: "توکنومیکس", platform: "آکادمی همراه", duration: "30 ساعت", year: "1401" },
  { title: "Performance & Tuning در SQL Server", platform: "نیک آموز", duration: "75 ساعت", year: "1399" },
  { title: "کوئری نویسی در Sql Server", platform: "نیک آموز", duration: "45 ساعت", year: "1399" },
  { title: "Cryptography 1", platform: "Coursera", duration: "30 ساعت", year: "1396" },
];

export default function ProfessionalSkillsSection() {
  const [activeTab, setActiveTab] = useState('skills');

  return (
    <section className="relative py-20 px-6 overflow-hidden bg-slate-50 dark:bg-slate-950" id="skills" dir="rtl">
      {/* Background Blobs for modern look */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 mb-4 inline-block">
            تخصص و دستاوردها
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            ترکیبی از دانش عمیق در بلاکچین، هوش مصنوعی و توسعه وب برای خلق راهکارهای پیشرو و امن.
          </p>
        </div>

        {/* Custom Tabs */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab('skills')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === 'skills'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {/* TerminalSquare Icon SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><polyline points="8 10 12 14 8 18"></polyline><line x1="16" x2="16" y1="18" y2="18"></line>
            </svg>
            مهارت‌های فنی
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === 'courses'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {/* Award Icon SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>
            </svg>
            دوره‌ها و گواهینامه‌ها
          </button>
        </div>

        {/* Tab Content: Skills */}
        {activeTab === 'skills' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {skillsData.map((category, index) => (
              <div 
                key={index} 
                className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border border-white/20 dark:border-slate-800/50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl shadow-inner">
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 dir-ltr text-left w-full">
                    {category.category}
                  </h3>
                </div>
                
                <div className="space-y-6">
                  {category.items.map((skill, skillIndex) => (
                    <div key={skillIndex} className="group">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-slate-700 dark:text-slate-300 dir-ltr">
                          {skill.name}
                        </span>
                        <span className="text-xs font-bold px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-md">
                          {skill.label}
                        </span>
                      </div>
                      <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000 ease-out group-hover:opacity-80"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab Content: Courses */}
        {activeTab === 'courses' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {coursesData.map((course, index) => (
              <div 
                key={index} 
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:-translate-y-2 hover:shadow-xl hover:border-purple-500/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {/* GraduationCap Icon SVG */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                    </svg>
                  </div>
                  <h4 className={`text-lg font-bold text-slate-800 dark:text-slate-100 mb-4 ${course.title.match(/[a-zA-Z]/) ? 'dir-ltr text-left' : ''}`}>
                    {course.title}
                  </h4>
                </div>
                
                <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    {/* ShieldCheck Icon SVG */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-emerald-500">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path>
                    </svg>
                    <span>موسسه: <span className="font-semibold text-slate-800 dark:text-slate-300">{course.platform}</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Clock Icon SVG */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-blue-500">
                      <circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    <span>مدت: {course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Calendar Icon SVG */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-orange-500">
                      <rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" x2="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="10" y2="10"></line>
                    </svg>
                    <span>سال: {course.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
