import { notFound } from 'next/navigation';
import Link from 'next/link';
import { BLOG_POSTS } from '../../lib/blog-data';

// ۱. تولید متادیتای داینامیک برای سئو
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {

  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);
  console.log(post);

  if (!post) {
    return { title: 'پست یافت نشد' };
  }

  return {
    title: `${post.title} | وبلاگ من`,
    description: post.excerpt,
    // در صورت داشتن تصاویر، می‌توانید OpenGraph را هم اینجا اضافه کنید
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = BLOG_POSTS.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  console.log(post);

  // ۲. پیدا کردن پست‌های مرتبط بر اساس تگ‌های مشترک
  const relatedPosts = BLOG_POSTS
    .filter((p) => p.slug !== post.slug) // حذف پست فعلی از لیست
    .map((p) => {
      // تعداد تگ‌های مشترک را می‌شمارد
      const commonTags = p.tags.filter((tag) => post.tags.includes(tag)).length;
      return { ...p, commonTags };
    })
    .filter((p) => p.commonTags > 0) // فقط آنهایی که حداقل یک تگ مشترک دارند
    .sort((a, b) => b.commonTags - a.commonTags) // مرتب‌سازی بر اساس بیشترین شباهت
    .slice(0, 2); // انتخاب ۲ پست اول

  return (
    <article className="min-h-screen bg-slate-50 dark:bg-[#0B1120] pb-20">
      {/* هدر اختصاصی پست */}
      <header className="pt-24 pb-16 px-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex justify-center gap-2 mb-6">
            {post.tags.map(tag => (
              <span key={tag} className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full uppercase tracking-wider">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight mb-8">
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-6 text-sm text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-2">
               نویسنده: مدیریت
            </span>
            <span className="flex items-center gap-2">
              زمان مطالعه: {post.readTime}
            </span>
            <span className="flex items-center gap-2">
              تاریخ: {post.date}
            </span>
          </div>
        </div>
      </header>

      {/* محتوای پست */}
     <main className="max-w-3xl mx-auto px-6 py-12 prose prose-lg prose-slate dark:prose-invert prose-headings:font-bold prose-a:text-blue-600 dark:prose-a:text-blue-400" dir="rtl">
        {post.content}
      </main>

      {/* بخش پست‌های مرتبط */}
      {relatedPosts.length > 0 && (
        <section className="max-w-3xl mx-auto px-6 py-12 mt-10 border-t border-slate-200 dark:border-slate-800">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">مقالات مرتبط</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedPosts.map((related) => (
              <Link 
                href={`/blog/${related.slug}`} 
                key={related.id}
                className="block p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
              >
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-tight">
                  {related.title}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                  {related.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* دکمه بازگشت */}
      <div className="max-w-3xl mx-auto px-6 mt-8">
        <Link 
          href="/blog"
          className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          <span>&rarr;</span> بازگشت به وبلاگ
        </Link>
      </div>
    </article>
  );
}
