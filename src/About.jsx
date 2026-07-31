import React from 'react';
import { Award, ShieldCheck, Heart, Sparkles, Compass, CheckCircle } from 'lucide-react';

export default function About() {
  const milestones = [
    { year: '۱۳۹۱', title: 'تاسیس مونو گیفت', desc: 'شروع با یک کارگاه دستی کوچک بسته‌بندی نفیس و تامین روان‌نویس‌های مدیریتی.' },
    { year: '۱۳۹۵', title: 'راه‌اندازی خط تولید چرم و هاردباکس', desc: 'بومی‌سازی فرآیند ساخت جعبه‌های سخت مغناطیسی و کیف‌های چرم مونو برای اولین بار.' },
    { year: '۱۳۹۹', title: 'افزایش ظرفیت تولید تا ۵۰,۰۰۰ هدیه سالانه', desc: 'توسعه سالن تولید مکانیزه، خرید دستگاه‌های فایبر لیزر صنعتی غول‌پیکر حکاکی.' },
    { year: '۱۴۰۲', title: 'کسب عنوان تامین‌کننده نمونه سال', desc: 'همکاری موفق با بیش از ۵۰۰ برند برتر و هلدینگ تراز اول در سراسر ایران.' },
  ];

  const values = [
    {
      title: 'تمرکز افراطی روی کیفیت برتر',
      desc: 'ما معتقدیم کیفیت هدیه تبلیغاتی نشان‌دهنده احترام و هویت برند شماست. هیچ محصول کم‌کیفیتی هرگز وارد چیدمان مونو گیفت نمی‌شود.',
      icon: <ShieldCheck size={28} className="text-secondary" />
    },
    {
      title: 'طراحی اصیل و همگام با مد جهانی',
      desc: 'استفاده از متریال با دوام عالی و کانسپت‌های نوین بومی‌سازی شده که حس لوکس و متمایز بودن را فوراً انتقال می‌دهند.',
      icon: <Sparkles size={28} className="text-secondary" />
    },
    {
      title: 'احترام به طبیعت و پایداری',
      desc: 'افزایش سالانه سهم هدایای با رویکرد پایداری محیط زیست شامل متریال‌های قابل بازیافت، چوب‌های طبیعی راش و بسته‌های دارای اکوسیستم گیاهی.',
      icon: <Compass size={28} className="text-secondary" />
    },
    {
      title: 'تعهد زمانی و لجستیک بدون نقص',
      desc: 'برای مناسبت‌ها و همایش‌های شما زمان طلاست. ما در مونو گیفت تضمین کتبی تحویل به موقع در زمان معین را همراه فاکتور تقدیم می‌کنیم.',
      icon: <CheckCircle size={28} className="text-secondary" />
    }
  ];

  const team = [
    {
      name: 'علیرضا شایان',
      role: 'مؤسس و مدیرعامل',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300&h=300'
    },
    {
      name: 'مریم حسینی',
      role: 'مدیر آتلیه طراحی و خلاقیت',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=300'
    },
    {
      name: 'امیر قاسمی',
      role: 'سرپرست تولید و کیفیت ست‌ها',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300'
    },
    {
      name: 'نازنین رضایی',
      role: 'مدیر امور مشتریان سازمانی',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300&h=300'
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="bg-surface py-16 lg:py-24 border-b border-surface-container">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-secondary font-bold text-label-sm tracking-wide bg-secondary-fixed px-4 py-1.5 rounded-full inline-block">میراث ۱۲ ساله ما</span>
            <h1 className="font-display-lg text-4xl md:text-5xl text-primary font-extrabold leading-tight">هنر هدیه دادن اصیل سازمانی</h1>
            <p className="font-body-lg text-lg text-on-surface-variant leading-relaxed text-justify">
              از سال ۱۳۹۱ مونو گیفت با چشم‌انداز تغییر کلی نگرش سنتی به هدایای تبلیغاتی پا به عرصه گذاشت. ما بر این باوریم که یک هدیه تبلیغاتی ساده نیست، بلکه نمادی عینی از شان، کیفیت، شخصیت و ارزشمندی برند شماست که در ذهن مخاطب نقش می‌بندد.
            </p>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-secondary-fixed/30 rounded-2xl transform rotate-3" />
            <img
              src="https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=600"
              alt="Our Story"
              className="w-full aspect-[16/10] object-cover rounded-2xl shadow-md relative z-10 border-2 border-surface-container-high"
            />
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-12 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-primary">مسیر رشد و بالندگی مونو گیفت</h2>
          <p className="text-body-md text-on-surface-variant">
            مروری کوتاه بر چگونگی تبدیل یک ایده خلاقانه کوچک به بزرگ‌ترین تامین‌کننده ست‌های لوکس مدیریتی کشور.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {milestones.map((item, idx) => (
            <div key={idx} className="bg-surface-container-lowest border border-surface-container p-8 rounded-2xl shadow-sm relative group hover:shadow-md transition-all">
              <div className="text-5xl font-extrabold text-secondary/15 absolute top-4 left-6 group-hover:text-secondary/30 transition-colors" dir="ltr">
                {item.year}
              </div>
              <div className="space-y-3 pt-6">
                <h3 className="text-body-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-body-md text-on-surface-variant leading-relaxed text-justify">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Corporate Values */}
      <section className="bg-surface py-20 border-y border-surface-container">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold text-primary">ارزش‌های بنیادین کار ما</h2>
            <p className="text-body-md text-on-surface-variant">
              ما در تار و پود خدماتمان به این اصول پایبندیم تا کیفیت هر ست ارسالی مایه سربلندی برند کارفرمایانمان باشد.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((v, idx) => (
              <div key={idx} className="bg-surface-container-lowest p-8 rounded-2xl border border-surface-container shadow-sm flex gap-6 items-start">
                <div className="p-4 bg-secondary-fixed rounded-2xl text-secondary shrink-0">
                  {v.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-body-lg font-bold text-on-surface">{v.title}</h3>
                  <p className="text-body-md text-on-surface-variant leading-relaxed text-justify">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-12 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-primary">تیم پرانرژی و مجرب مونو گیفت</h2>
          <p className="text-body-md text-on-surface-variant">
            متخصصان ما با اشتیاق شبانه‌روزی در بخش‌های طراحی، تولید، مارکتینگ و کنترل کیفیت تلاش می‌کنند تا شاهکارهایی ماندگار خلق نمایند.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="bg-surface-container-lowest border border-surface-container rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all text-center">
              <div className="aspect-square bg-surface-container-low overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-body-lg font-bold text-on-surface">{member.name}</h3>
                <p className="text-xs text-secondary font-semibold mt-1">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
