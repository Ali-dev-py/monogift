import React, { useState } from 'react';
import { Gift, ShieldCheck, PenTool, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

export default function Services() {
  const [activeFaq, setActiveFaq] = useState(null);

  const services = [
    {
      title: 'مشاوره و طراحی اختصاصی',
      desc: 'کارشناسان ما برند، رنگ سازمانی و مخاطبان هدف شما را تحلیل کرده و خلاقانه‌ترین گزینه‌ها را با طراحی بسته‌بندی سفارشی برای تایید شما تصویرسازی می‌کنند.',
      icon: <Sparkles className="text-secondary" size={28} />,
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'حکاکی لیزری و شخصی‌سازی نام',
      desc: 'امکان چاپ و حک لیزری نام اختصاصی هر مدیر، لوگوی برند شما و متون دلخواه روی فلز، چرم، چوب و شیشه با پیشرفته‌ترین دستگاه‌های حکاکی فایبر دنیا.',
      icon: <PenTool className="text-secondary" size={28} />,
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'جعبه‌های دست‌ساز هاردباکس لوکس',
      desc: 'طراحی لوکس هاردباکس‌های مگنتی، کشویی و چوبی اعلا با پارچه‌های نگهدارنده جیر و مخمل داخلی، متناسب با ابعاد و ساختار دقیق هدایای شما.',
      icon: <Gift className="text-secondary" size={28} />,
      image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'کنترل کیفیت و گارانتی مونو سرویس',
      desc: 'تمامی قطعات پیش از بسته‌بندی نهایی توسط تیم مجرب کنترل کیفیت بررسی شده و با ضمانت‌نامه عدم مغایرت و تضمین سلامت کامل فیزیکی تقدیم می‌شوند.',
      icon: <ShieldCheck className="text-secondary" size={28} />,
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600'
    }
  ];

  const faqs = [
    {
      q: 'حداقل تعداد قابل سفارش برای هر ست تبلیغاتی چند عدد است؟',
      a: 'برای ست‌های مدیریتی لوکس هاردباکس مونو گیفت، حداقل سفارش ثبت شده ۵۰ عدد است. برای تک محصولات خاص دیگر مانند سررسید یا ماگ دماسنج‌دار حداقل تعداد ۱۰۰ عدد می‌باشد.'
    },
    {
      q: 'فرآیند طراحی و آماده‌سازی نمونه چقدر زمان می‌برد؟',
      a: 'طراحی اولیه پروپوزال دیجیتال ظرف ۲۴ الی ۴۸ ساعت انجام می‌شود. پس از تایید نهایی طرح دیجیتال، ساخت نمونه فیزیکی هدیه بین ۳ تا ۵ روز کاری زمان خواهد برد.'
    },
    {
      q: 'آیا امکان ارسال ست‌ها به آدرس‌های جداگانه وجود دارد؟',
      a: 'بله، مونو گیفت امکان ارسال مستقیم و اختصاصی هر هدیه به همراه کارت پستال با نام دریافت‌کننده به سراسر ایران را با هماهنگی کامل بخش روابط عمومی شما فراهم نموده است.'
    },
    {
      q: 'نحوه تسویه حساب و فاکتوردهی پروژه‌ها به چه صورت است؟',
      a: '۵۰ درصد مبلغ کل زمان تایید طرح و صدور فاکتور رسمی به صورت پیش‌پرداخت تسویه می‌شود و مابقی زمان تحویل نهایی ست‌ها و تایید رضایت شما تسویه خواهد شد.'
    }
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="bg-surface py-16 lg:py-24 border-b border-surface-container">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 text-center max-w-3xl space-y-6">
          <span className="text-secondary font-bold text-label-sm tracking-wide uppercase bg-secondary-fixed px-4 py-1.5 rounded-full">خدمات سازمانی ما</span>
          <h1 className="font-display-lg text-4xl md:text-5xl text-primary font-extrabold leading-tight">شخصی‌سازی همه‌جانبه، متناسب با پرستیژ برند شما</h1>
          <p className="font-body-lg text-lg text-on-surface-variant leading-relaxed">
            ما در مونو گیفت با ارائه پکیج همه‌جانبه خدمات از ایده، کانسپت و طراحی سه‌بعدی تا ساخت نمونه، حکاکی لیزری، مونتاژ نهایی و لجستیک سراسری، خیال شما را بابت کیفیت و زمان تحویل آسوده می‌کنیم.
          </p>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((srv, idx) => (
            <div
              key={idx}
              className="bg-surface-container-lowest border border-surface-container rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="p-8 space-y-4">
                <div className="w-14 h-14 bg-secondary-fixed rounded-2xl flex items-center justify-center">
                  {srv.icon}
                </div>
                <h3 className="text-title-sm font-extrabold text-on-surface group-hover:text-primary transition-colors">
                  {srv.title}
                </h3>
                <p className="text-body-md text-on-surface-variant leading-relaxed text-justify">
                  {srv.desc}
                </p>
              </div>
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-all duration-300 z-10" />
                <img
                  src={srv.image}
                  alt={srv.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-[800px] mx-auto px-6 md:px-12 space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold text-primary">پاسخ به سوالات متداول</h2>
          <p className="text-body-md text-on-surface-variant">
            سوالی دارید؟ در این بخش رایج‌ترین سوالات کارفرمایان درباره هدایای مونو گیفت پاسخ داده شده است.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-surface-container-lowest border border-surface-container rounded-2xl overflow-hidden shadow-sm transition-all"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full py-5 px-6 flex items-center justify-between font-bold text-body-lg text-on-surface hover:text-primary transition-colors text-right"
              >
                <span>{faq.q}</span>
                {activeFaq === idx ? (
                  <ChevronUp className="text-secondary" size={20} />
                ) : (
                  <ChevronDown className="text-outline" size={20} />
                )}
              </button>

              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  activeFaq === idx ? 'max-h-[300px] border-t border-surface-container-high' : 'max-h-0'
                }`}
              >
                <div className="p-6 text-body-md text-on-surface-variant leading-relaxed text-justify bg-surface">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
