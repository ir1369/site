import './globals.css'
import type { Metadata } from 'next'
import Footer from './components/footer'
import Sidebar from './components/Sidebar' 
import Header from './components/Header'
import localFont from 'next/font/local';

export const metadata: Metadata = {
  title: 'آرین عرب نوری | پورتفولیو',
  description: 'وب‌سایت شخصی و پورتفولیوی آرین عرب نوری، پژوهشگر بلاکچین و توسعه‌دهنده نرم‌افزار',
}

const vazirmatn = localFont({
  src: '../public/fonts/vazir.ttf', // مسیر فایل فونت شما
  variable: '--font-vazirmatn',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl" className="scroll-smooth">
      <body className={`${vazirmatn.className} antialiased font-sans bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-900 dark:text-slate-100 flex`}>
        
        {/* سایدبار ثابت - در موبایل مخفی (همبرگری) و در دسکتاپ با عرض w-72 در سمت راست ثابت است */}
        <Sidebar />

        {/* 
          wrapper اصلی سایت:
          - md:pr-72: چون عرض سایدبار ما w-72 است، در دسکتاپ باید به همین اندازه از راست فاصله بگیریم تا زیر آن نرود.
          - pt-16 md:pt-0: در موبایل چون هدر همبرگری فیکس بالا داریم، باید کمی محتوا را پایین بیاوریم.
          - w-full: برای اینکه محتوا کل عرض باقی‌مانده را پر کند.
        */}
        <div className="flex flex-col min-h-screen w-full md:pr-72 pt-16 md:pt-0">
          
          {/* هدر اصلی سایت (که فقط شامل لینک‌های اصلی و ابزارهاست) */}
          <Header />
          
          {/* محتوای اصلی هر صفحه */}
          <main className="flex-grow">
            {children}
          </main>
          
          <Footer />
        </div>
        
      </body>
    </html>
  )
}
