import Link from 'next/link';
import { BLOG_POSTS } from './lib/blog-data';
import Hero from './components/Herosection';



export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200">

      {/* بخش Hero (معرفی اصلی) */}
      <Hero />
      {/* بخش پژوهش‌ها و مقالات برجسته (استخراج شده از رزومه) */}
      <section id="research" className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <h3 className="text-3xl font-bold mb-12 text-slate-900">پژوهش‌های برجسته</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {/* مقاله 1 */}
            <div className="p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="text-blue-600 mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
              </div>
              <h4 className="text-xl font-bold mb-3 text-slate-800">معماری امن BACASE-SH</h4>
              <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                رمزنگاری نامتقارن با قابلیت جستجو بر بستر بلاک‌چین، طراحی شده برای امنیت سیستم‌های مراقبت‌های بهداشتی هوشمند (Smart Healthcare).
              </p>
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Blockchain</span>
            </div>

            {/* مقاله 2 */}
            <div className="p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="text-indigo-600 mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
              </div>
              <h4 className="text-xl font-bold mb-3 text-slate-800">مدیریت USIM در شبکه‌های موبایل</h4>
              <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                یک رویکرد نوین مبتنی بر بلاک‌چین برای مدیریت امن شبکه‌های موبایل و سیم‌کارت‌ها، جلوگیری از رفتارهای مخرب و افزایش حریم خصوصی.
              </p>
              <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-full">Telecommunications</span>
            </div>
          </div>
        </div>
      </section>

      {/* بخش تخصص‌ها */}
      <section id="skills" className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <h3 className="text-3xl font-bold mb-12">استک تکنولوژی من</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <SkillCard title="Blockchain & Web3" skills={['Smart Contracts', 'DeFi & Tokenization', 'Solidity']} />
            <SkillCard title="AI & Data Science" skills={['Generative AI', 'LangChain / Hugging Face', 'Scikit-Learn / Pandas']} />
            <SkillCard title="Backend & DB" skills={['Node.js / Python', 'PostgreSQL / SQL Server', 'GraphQL / HTTP']} />
            <SkillCard title="Frontend & Tools" skills={['React / Next.js', 'Tailwind CSS', 'Git & Docker']} />
          </div>
        </div>
      </section>

      {/* پیش‌نمایش وبلاگ */}
      <section id="blog" className="py-20 bg-slate-50">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex justify-between items-end mb-12">
            <h3 className="text-3xl font-bold text-slate-900">آخرین مقالات وبلاگ</h3>
            <Link href="/blog" className="text-blue-600 font-medium hover:underline">مشاهده همه مقالات &larr;</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <BlogCard
                key={post.id}
                slug={post.slug}
                title={post.title}
                date={post.date}
                category={post.tags[0]}
                excerpt={post.excerpt}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

// کامپوننت‌های کمکی برای تمیزی کد
function SkillCard({ title, skills }: { title: string, skills: string[] }) {
  return (
    <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
      <h4 className="text-lg font-semibold mb-4 text-blue-400">{title}</h4>
      <ul className="space-y-2 text-slate-300 text-sm">
        {skills.map((skill, index) => (
          <li key={index} className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}

function BlogCard({ slug, title, date, category, excerpt }: {
  slug: string, title: string, date: string, category: string, excerpt: string
}) {
  return (
    <Link href={`/blog/${slug}`}>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">{category}</span>
          <span className="text-xs text-slate-400">{date}</span>
        </div>
        <h4 className="text-lg font-bold text-slate-800 mb-2 leading-snug">{title}</h4>
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">{excerpt}</p>
        <span className="text-blue-600 text-sm font-medium">خواندن مقاله &larr;</span>
      </div>
    </Link>
  );
}

