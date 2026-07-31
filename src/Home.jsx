import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Gift, Shield, Sparkles, Clock, Star, ArrowUpRight } from 'lucide-react';

export default function Home() {
  const stats = [
    { value: '۱۲+', label: 'سال سابقه درخشان' },
    { value: '۵۰۰+', label: 'برند و سازمان همکار' },
    { value: '۵۰,۰۰۰+', label: 'هدیه ارسال شده' },
    { value: '۹۸٪', label: 'رضایت مشتریان' },
  ];

  const categories = [
    {
      title: 'ست‌های مدیریتی لوکس',
      desc: 'ترکیبی بی‌نظیر از هدایای چرمی، قلم‌های نفیس و سررسیدهای خاص با بسته‌بندی‌های باشکوه.',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600',
      link: '/products?category=executive'
    },
    {
      title: 'هدایای دیجیتال و مدرن',
      desc: 'پاوربانک‌های ظریف، اسپیکرهای باکیفیت و اکسسوری‌های تکنولوژی سفارشی شده با برند شما.',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600',
      link: '/products?category=digital'
    },
    {
      title: 'ست‌های پذیرایی و دکوراتیو',
      desc: 'ظروف نفیس صنایع دستی، پک‌های دمنوش و ست‌های قهوه و چای با دیزاین فاخر ایرانی.',
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600',
      link: '/products?category=reception'
    },
    {
      title: 'هدایای خلاقانه و دوستدار طبیعت',
      desc: 'محصولات ساخته شده از مواد بازیافتی و گیاهان ماندگار آپارتمانی با رویکرد پایداری محیط زیست.',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600',
      link: '/products?category=eco'
    },
  ];

  const services = [
    {
      title: 'طراحی کاملاً سفارشی و اختصاصی',
      desc: 'خلق هدایای منحصربه‌فرد بر اساس هویت بصری، رنگ سازمانی و اهداف استراتژیک برند شما.',
      icon: <Sparkles className="text-secondary" size={24} />
    },
    {
      title: 'حکاکی و شخصی‌سازی پیشرفته',
      desc: 'استفاده از دقیق‌ترین دستگاه‌های لیزر صنعتی برای حک نام مخاطبان و لوگو روی بدنه محصولات.',
      icon: <Shield className="text-secondary" size={24} />
    },
    {
      title: 'تضمین کیفیت بی‌قید و شرط',
      desc: 'کنترل کیفیت چند مرحله‌ای تمام قطعات و ست‌ها پیش از قرارگیری در جعبه‌های بسته‌بندی.',
      icon: <Star className="text-secondary" size={24} />
    },
    {
      title: 'بسته‌بندی فاخر با متریال لوکس',
      desc: 'دیزاین جعبه‌های هاردباکس مغناطیسی، مخملی و چوبی که حس شکوه هدیه را چندبرابر می‌کنند.',
      icon: <Gift className="text-secondary" size={24} />
    },
  ];

  const steps = [
    { step: '۰۱', title: 'مشاوره تخصصی', desc: 'بررسی اهداف برند شما، مخاطبان هدف، تعداد مد نظر و بودجه پیشنهادی شما.' },
    { step: '۰۲', title: 'ارائه طرح اولیه', desc: 'طراحی کانسپت‌ها و پروپوزال‌های تصویری منطبق بر سلیقه و هویت سازمانی.' },
    { step: '۰۳', title: 'تولید نمونه فیزیکی', desc: 'آماده‌سازی یک نمونه از هدیه برای تایید نهایی کیفیت، رنگ و نوع حک لوگو.' },
    { step: '۰۴', title: 'تولید انبوه و تحویل', desc: 'بسته‌بندی دستی نفیس و تحویل به موقع در سراسر کشور با هماهنگی کامل.' },
  ];

  const testimonials = [
    {
      quote: 'همکاری با مونو گیفت یکی از بهترین تجربه‌های تبلیغاتی ما بود. بسته‌بندی‌های لوکس و کیفیت ست‌های چرمی به شدت مورد پسند مدیران ارشد ما قرار گرفت.',
      author: 'مهندس حسینی',
      role: 'مدیر روابط عمومی بانک پاسارگاد',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    {
      quote: 'دقت در حک لوگو و سرعت تحویل ست‌های نوروزی از مونو گیفت تحسین‌برانگیز بود. هدایا کاملاً منعکس‌کننده ارزش‌های برند مدرن ما بودند.',
      author: 'سارا کریمی',
      role: 'مدیر برند اسنپ',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-surface py-20 lg:py-32">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute top-1/4 left-1/4 -z-10 h-96 w-96 rounded-full bg-primary-fixed/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 -z-10 h-96 w-96 rounded-full bg-secondary-fixed/20 blur-3xl" />

        <div className="max-w-[1280px] mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary-fixed text-on-primary-fixed px-4 py-1.5 rounded-full text-label-sm font-bold">
              <Sparkles size={16} />
              <span>پیشرو در صنعت هدایای تبلیغاتی و ست‌های سازمانی لوکس</span>
            </div>
            <h1 className="font-display-lg text-4xl md:text-5xl lg:text-6xl text-primary leading-tight font-extrabold">
              هدیه‌ای ماندگار <br />
              <span className="text-secondary">برای برند و مشتریان خاص شما</span>
            </h1>
            <p className="font-body-lg text-lg text-on-surface-variant max-w-2xl leading-relaxed text-justify">
              تخصص ما در مونو گیفت، خلق و ارائه نفیس‌ترین ست‌های هدیه مدیریتی با بسته‌بندی‌های منحصربه‌فرد است. ما کیفیت ممتاز، طراحی خلاقانه مدرن و ارزش‌های برندینگ شما را به یک پیوند عاطفی ماندگار تبدیل می‌کنیم.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/products"
                className="bg-secondary-container text-on-secondary-container hover:bg-secondary-container/90 px-8 py-3.5 rounded-full font-title-sm font-bold transition-all duration-300 shadow-md flex items-center gap-2"
              >
                <span>مشاهده کاتالوگ محصولات</span>
                <ArrowLeft size={20} />
              </Link>
              <Link
                to="/contact"
                className="border border-outline hover:border-primary hover:text-primary px-8 py-3.5 rounded-full font-title-sm font-bold transition-all duration-300"
              >
                درخواست مشاوره اختصاصی
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[420px]">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-[2rem] transform rotate-6 scale-105 opacity-10 blur-md" />
              <img
                src="https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=600"
                alt="Luxury Corporate Gift Box"
                className="rounded-[2rem] shadow-xl w-full aspect-[4/5] object-cover relative z-10 border-4 border-surface-container-lowest"
              />
              <div className="absolute -bottom-6 -right-6 bg-surface-container-lowest p-5 rounded-2xl shadow-lg z-20 flex items-center gap-4 border border-surface-container-high">
                <div className="p-3 bg-secondary-fixed rounded-xl text-secondary">
                  <Gift size={24} />
                </div>
                <div>
                  <div className="text-title-sm font-extrabold text-on-surface">جعبه‌های لوکس</div>
                  <div className="text-label-sm text-on-surface-variant">طراحی دست‌ساز و خلاقانه</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-12">
        <div className="bg-surface-container-lowest border border-surface-container shadow-md rounded-[2rem] p-8 md:p-12 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y-2 lg:divide-y-0 lg:divide-x-2 lg:divide-x-reverse divide-surface-container">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-2 pt-6 lg:pt-0">
              <div className="text-4xl md:text-5xl font-extrabold text-primary" dir="ltr">
                {stat.value}
              </div>
              <div className="text-body-md text-on-surface-variant font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Product Categories Section */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-12 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary">دسته‌بندی‌های ویژه مونو گیفت</h2>
          <p className="text-body-md text-on-surface-variant leading-relaxed">
            محصولات ما با بالاترین استانداردهای کیفی، دقت در جزئیات، رنگ‌آمیزی سازگار و مواد اولیه متمایز آماده شده‌اند.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-surface-container shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col md:flex-row group"
            >
              <div className="md:w-1/2 overflow-hidden aspect-[4/3] md:aspect-auto">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                />
              </div>
              <div className="md:w-1/2 p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="text-title-sm font-bold text-on-surface group-hover:text-primary transition-colors">{cat.title}</h3>
                  <p className="text-body-md text-on-surface-variant leading-relaxed text-justify">{cat.desc}</p>
                </div>
                <Link
                  to={cat.link}
                  className="inline-flex items-center gap-2 text-secondary font-bold text-label-sm group/link hover:text-secondary-container"
                >
                  <span>مشاهده محصولات این دسته</span>
                  <ArrowUpRight size={18} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us Section */}
      <section className="bg-surface py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-secondary font-bold text-label-sm tracking-wide uppercase border-b-2 border-secondary pb-1">چرا مونو گیفت؟</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary leading-tight">مزایای همکاری و استانداردهای طراحی ما</h2>
            <p className="text-body-md text-on-surface-variant leading-relaxed text-justify">
              برندهای معتبر، مونو گیفت را به خاطر توجه افراطی به کیفیت، بسته‌بندی نفیس هاردباکس و تحویل متعهدانه در تیراژ بالا انتخاب می‌کنند. ما فراتر از یک هدیه ساده، رسانه‌ای قدرتمند برای هویت و ارزش‌های اصیل سازمان شما خلق می‌کنیم.
            </p>
            <div className="pt-4">
              <Link
                to="/about"
                className="bg-primary text-on-primary hover:bg-primary-container px-6 py-3 rounded-full font-bold text-label-sm inline-flex items-center gap-2"
              >
                <span>درباره داستان مونو گیفت بیشتر بدانید</span>
                <ArrowLeft size={16} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((item, idx) => (
              <div
                key={idx}
                className="bg-surface-container-lowest p-6 rounded-2xl border border-surface-container shadow-sm hover:shadow-md transition-all space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="text-body-lg font-bold text-on-surface">{item.title}</h3>
                <p className="text-body-md text-on-surface-variant leading-relaxed text-justify">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Steps Section */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-12 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary">مراحل سفارش و تامین هدایا</h2>
          <p className="text-body-md text-on-surface-variant">
            ما فرآیند سخت انتخاب هدیه تبلیغاتی سازمانی را به یک تجربه شفاف، ساده و کاملاً لذت‌بخش تبدیل کرده‌ایم.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((item, idx) => (
            <div key={idx} className="bg-surface-container-lowest p-8 rounded-2xl border border-surface-container shadow-sm hover:shadow-md transition-all relative z-10 space-y-4">
              <div className="text-4xl font-extrabold text-secondary/30" dir="ltr">{item.step}</div>
              <h3 className="text-body-lg font-bold text-on-surface">{item.title}</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed text-justify">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-surface-container-low py-20 border-y border-surface-container">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary">دیدگاه شرکای تجاری ما</h2>
            <p className="text-body-md text-on-surface-variant">
              افتخار مونو گیفت اعتماد و رضایت همیشگی برندهای پیشرو و سازمان‌های برتر کشور است.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((item, idx) => (
              <div key={idx} className="bg-surface-container-lowest p-8 rounded-2xl border border-surface-container shadow-sm flex flex-col justify-between space-y-6">
                <p className="text-body-md text-on-surface-variant italic leading-relaxed text-justify">
                  " {item.quote} "
                </p>
                <div className="flex items-center gap-4 border-t border-surface-container-high pt-6">
                  <img src={item.avatar} alt={item.author} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="text-body-md font-bold text-on-surface">{item.author}</h4>
                    <p className="text-label-sm text-secondary font-medium">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-12">
        <div className="bg-gradient-to-l from-primary to-primary-container text-on-primary rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden shadow-xl text-center md:text-right flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-2xl pointer-events-none" />
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">آماده‌اید تجربه هدیه‌دهی سازمان خود را ارتقا دهید؟</h2>
            <p className="text-body-lg text-primary-fixed-dim leading-relaxed text-justify md:text-right">
              برای دریافت کاتالوگ جامع مونو گیفت، مشاوره شخصی‌سازی تخصصی و تخمین هزینه پروژه‌ها با توجه به بودجه شما، کارشناسان مجرب ما آماده راهنمایی شما هستند.
            </p>
          </div>
          <div className="shrink-0 flex gap-4">
            <Link
              to="/contact"
              className="bg-secondary text-on-secondary hover:bg-secondary-container px-8 py-4 rounded-full font-bold text-label-sm shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              ارتباط با کارشناسان فروش
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
