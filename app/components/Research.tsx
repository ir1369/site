'use client';

import React, { useState } from 'react';

// ==========================================
// Types
// ==========================================
interface Paper {
  id: number;
  title: string;
  year: string;
  type: string;
  tags: string[];
  // فیلدهای اضافه شده برای پشتیبانی از فیچرهای پیشرفته تعاملی
  abstract: string;
  authors: string;
  doi?: string;
  link: string;
  citation: string;
}

interface AcademicService {
  id: number;
  role: string;
  journal: string;
  index: string;
  year: string;
}

// ==========================================
// Data (داده‌های شما + فیلدهای تکمیلی نمونه)
// ==========================================
const researchProjects: Paper[] = [
  {
    id: 1,
    title: "BACASE-SH: Blockchain-based authenticated certificate-less asymmetric searchable encryption for smart healthcare",
    year: "منتشر شده", // در مرتب‌سازی به عنوان جدیدترین در نظر گرفته می‌شود
    type: "Research Paper",
    tags: ["Blockchain", "Searchable Encryption", "Smart Healthcare", "Data Security"],
    abstract: "در این پژوهش، یک طرح رمزنگاری جستجوپذیر نامتقارن بدون گواهی (BACASE-SH) برای سیستم‌های سلامت هوشمند ارائه شده است. پیچیدگی محاسباتی در فاز جستجو برابر با $O(1)$ و سربار ذخیره‌سازی کاهش یافته است، در حالی که امنیت داده‌ها توسط قراردادهای هوشمند تضمین می‌گردد.",
    authors: "نام شما، و همکاران",
    doi: "10.1016/j.jisa.2023.xxx",
    link: "https://doi.org/10.1016/j.jisa...",
    citation: "Your Name, et al. (2024). BACASE-SH... Journal of Information Security."
  },
  {
    id: 2,
    title: "A Blockchain-Based Approach for USIM Management in Mobile Networks",
    year: "1403",
    type: "Research Paper",
    tags: ["Blockchain", "Mobile Networks", "USIM Management", "Telecom Security"],
    abstract: "مدیریت USIM در شبکه‌های موبایل نیازمند امنیت بالاست. ما یک رویکرد مبتنی بر بلاکچین پیشنهاد داده‌ایم که در آن فرآیند احراز هویت با استفاده از توابع هش رمزنگاری مانند $H : \\{0,1\\}^* \\rightarrow \\mathbb{Z}_q^*$ بهینه‌سازی شده است.",
    authors: "نام شما، و همکاران",
    link: "https://ieee.org/...",
    citation: "Your Name, et al. (2023). A Blockchain-Based Approach for USIM..."
  },
  {
    id: 3,
    title: "A blockchain based framework for complete secure data outsourcing with malicious behavior prevention",
    year: "1399",
    type: "Research Paper",
    tags: ["Blockchain Security", "Data Outsourcing", "Malicious Prevention"],
    abstract: "این مقاله یک چارچوب امنیتی برای برون‌سپاری داده‌ها ارائه می‌دهد که از رفتار مخرب گره‌ها جلوگیری می‌کند. احتمال موفقیت حمله در این روش به $P(A) < \\epsilon$ میل می‌کند.",
    authors: "نام شما، و همکاران",
    link: "#",
    citation: "Your Name, et al. (2020). A blockchain based framework..."
  },
  {
    id: 4,
    title: "Asymmetric Searchable Encryption with Grant search capability",
    year: "1398",
    type: "Research Paper",
    tags: ["Cryptography", "Searchable Encryption", "Access Control"],
    abstract: "در این طرح، قابلیت اعطای حق جستجو در رمزنگاری نامتقارن جستجوپذیر مورد بررسی قرار گرفته است. زمان اجرای الگوریتم تولید کلید با بهبود مکانیزم‌های جفت‌شوندگی (Pairing) به میزان چشمگیری کاهش یافته است.",
    authors: "نام شما، و همکاران",
    link: "#",
    citation: "Your Name, et al. (2019). Asymmetric Searchable Encryption..."
  }
];

const academicServices: AcademicService[] = [
  {
    id: 1,
    role: "Journal Reviewer",
    journal: "Journal of Industrial Information Integration",
    index: "ISI Q1",
    year: "1402",
  },
  {
    id: 2,
    role: "Journal Reviewer",
    journal: "Peer-to-Peer Networking and Applications",
    index: "ISI Q2",
    year: "1401",
  }
];

// ==========================================
// Component
// ==========================================
export default function ResearchSection() {
  const [expandedPaper, setExpandedPaper] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleCopyCitation = (id: number, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // فیلتر مقالات
  const processedResearch = researchProjects.filter(paper => {
    const matchesSearch = paper.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = selectedTag ? paper.tags.includes(selectedTag) : true;
    return matchesSearch && matchesTag;
  });

  return (
    <section className="py-16 px-6 max-w-6xl mx-auto" id="research" dir="rtl">
      
      {/* هدر بخش */}
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-extrabold text-slate-800 dark:text-slate-100 mb-4 tracking-tight">
          پژوهش‌ها و مقالات
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          تمرکز بر امنیت داده‌ها، رمزنگاری، بلاکچین و سیستم‌های توزیع‌شده
        </p>
      </div>

      {/* نوار جستجو و تگ فعال */}
      <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between bg-white dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 backdrop-blur-sm shadow-sm">
        <div className="w-full md:w-1/2 relative">
          <input 
            type="text" 
            placeholder="جستجو در عنوان مقالات..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition w-full"
          />
        </div>
        {selectedTag && (
          <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-xl border border-blue-200 dark:border-blue-800/50 w-full md:w-auto">
            <span className="text-sm font-medium">فیلتر شده با: #{selectedTag}</span>
            <button onClick={() => setSelectedTag(null)} className="mr-auto text-blue-500 hover:text-blue-700">✕</button>
          </div>
        )}
      </div>

      {/* بخش مقالات (Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20">
        {processedResearch.map((project) => (
          <div 
            key={project.id} 
            className={`group relative bg-white dark:bg-slate-900 border ${expandedPaper === project.id ? 'border-blue-400 dark:border-blue-500 ring-1 ring-blue-400/50' : 'border-slate-200 dark:border-slate-800'} rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col`}
          >
            {/* Glow Effect on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent dark:from-blue-900/10 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            <div className="p-6 flex flex-col flex-grow relative z-10">
              <div className="flex justify-between items-start mb-5">
                <span className="bg-blue-100/80 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-sm">
                  {project.type}
                </span>
                <span className={`text-sm font-bold px-3 py-1 rounded-full ${project.year === 'منتشر شده' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800'}`}>
                  {project.year}
                </span>
              </div>
              
              <h3 className="text-lg md:text-xl font-extrabold text-slate-800 dark:text-slate-100 mb-5 leading-snug text-left dir-ltr">
                {project.title}
              </h3>
              
              <div className="flex flex-wrap gap-2 mt-auto text-left dir-ltr mb-6">
                {project.tags.map((tag, index) => (
                  <button 
                    key={index}
                    onClick={() => setSelectedTag(tag)}
                    className="bg-slate-50 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors border border-slate-200 dark:border-slate-700"
                  >
                    #{tag}
                  </button>
                ))}
              </div>

              {/* دکمه باز و بسته کردن جزئیات */}
              <button 
                onClick={() => setExpandedPaper(expandedPaper === project.id ? null : project.id)} 
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold rounded-xl transition-colors flex justify-center items-center gap-2"
              >
                {expandedPaper === project.id ? 'بستن جزئیات ▲' : 'مشاهده چکیده و استناد ▼'}
              </button>
            </div>

            {/* بخش آکاردئون (جزئیات) */}
            <div className={`grid transition-all duration-300 ease-in-out ${expandedPaper === project.id ? 'grid-rows-[1fr] opacity-100 border-t border-slate-100 dark:border-slate-800' : 'grid-rows-[0fr] opacity-0'}`}>
              <div className="overflow-hidden bg-slate-50/80 dark:bg-slate-950/50 backdrop-blur-sm">
                <div className="p-6">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">چکیده:</h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed text-justify mb-6">{project.abstract}</p>
                  
                  <div className="flex flex-col gap-3 bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-800 rounded-xl">
                    <div className="text-sm">
                      <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">استناد (Citation):</span>
                      <span className="text-slate-500 font-mono text-xs block break-all text-left dir-ltr">{project.citation}</span>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <button onClick={() => handleCopyCitation(project.id, project.citation)} className="flex-1 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-medium transition">
                        {copiedId === project.id ? 'کپی شد ✓' : 'کپی ارجاع'}
                      </button>
                      <a href={project.link} target="_blank" rel="noreferrer" className="flex-1 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 text-sm font-medium rounded-lg text-center transition">
                        لینک مقاله ↗
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* بخش سوابق داوری (طراحی ویژه Publons/Web of Science Style) */}
      <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 rounded-[2rem] p-8 md:p-12 overflow-hidden shadow-2xl">
        {/* افکت پس‌زمینه کارت */}
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-2 flex items-center gap-3">
                سوابق علمی و داوری
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 text-lg border border-emerald-500/30">✓</span>
              </h3>
              <p className="text-slate-400 text-sm">داوری تخصصی (Peer-Review) در ژورنال‌های معتبر بین‌المللی</p>
            </div>
            <span className="px-4 py-2 bg-white/10 backdrop-blur-md text-white text-sm font-bold rounded-xl border border-white/10">
              {academicServices.length} ژورنال تایید شده
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {academicServices.map((service) => (
              <div key={service.id} className="group relative p-6 bg-white/5 hover:bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 transition-all duration-300 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-sm text-emerald-400 font-bold tracking-wider uppercase">
                    {service.role}
                  </span>
                  <span className="text-slate-400 text-sm font-mono bg-black/20 px-3 py-1 rounded-lg">
                    {service.year}
                  </span>
                </div>
                
                <h4 className="text-lg font-bold text-white text-left dir-ltr mb-6 leading-tight group-hover:text-blue-300 transition-colors">
                  {service.journal}
                </h4>
                
                <div className="mt-auto flex items-center gap-3">
                  <span className={`text-xs font-extrabold px-3 py-1.5 rounded-lg shadow-inner ${
                    service.index === 'ISI Q1' 
                    ? 'bg-gradient-to-r from-amber-200 to-yellow-400 text-yellow-900' 
                    : 'bg-gradient-to-r from-slate-200 to-slate-400 text-slate-800'
                  }`}>
                    {service.index}
                  </span>
                  <span className="text-slate-500 text-xs font-medium">Verified Record</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
