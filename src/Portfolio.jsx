import React, { useState, useMemo } from 'react';
import { X, Search, ZoomIn, Calendar, Building, Tag } from 'lucide-react';

export default function Portfolio() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null); // Lightbox state

  const filters = [
    { id: 'all', name: 'همه پروژه‌ها' },
    { id: 'bank', name: 'بانک و موسسات مالی' },
    { id: 'tech', name: 'شرکت‌های فناوری و استارتاپ‌ها' },
    { id: 'industrial', name: 'صنایع و معادن بزرگ' },
  ];

  const projects = [
    {
      id: 1,
      title: 'پک هدیه مدیران ارشد سامسونگ',
      brand: 'Samsung Electronics',
      category: 'tech',
      date: 'دی ۱۴۰۲',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800',
      desc: 'ست مدیریتی شامل پاوربانک چرمی، قلم پیرکاردین شناسنامه‌دار و سررسید با جلد طبیعی گاو ارائه‌شده در جعبه هاردباکس لوکس اختصاصی.'
    },
    {
      id: 2,
      title: 'بسته هدیه سبز ایرانسل',
      brand: 'Irancell MTN',
      category: 'tech',
      date: 'اسفند ۱۴۰۲',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
      desc: 'ست هدیه خلاقانه شامل گلدان بتنی پتوس، ماگ سرامیکی مات و سررسید چوب‌پنبه‌ای منطبق بر اهداف پایداری ایرانسل.'
    },
    {
      id: 3,
      title: 'کلکسیون نوروزی بانک پاسارگاد',
      brand: 'Pasargad Bank',
      category: 'bank',
      date: 'اسفند ۱۴۰۲',
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800',
      desc: 'دیزاین فاخر رومیزی ترمه ابریشم ابریشمی اصل یزد به همراه یک جفت گلدان فیروزه‌کوبی اعلای اصفهان با جعبه با چرم سرمه‌ای برجسته.'
    },
    {
      id: 4,
      title: 'ست چرمی اختصاصی اسنپ',
      brand: 'Snapp!',
      category: 'tech',
      date: 'مهر ۱۴۰۲',
      image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800',
      desc: 'کیف دستی مدارک چرم اشبالت، ماگ دبل وال هوشمند با دماسنج لمسی و جاکلیدی ست چرمی زرد رنگ اختصاصی با لوگوی حک‌شده اسنپ.'
    },
    {
      id: 5,
      title: 'پک آرامش دیجی‌کالا برای وبینارها',
      brand: 'Digikala',
      category: 'tech',
      date: 'آبان ۱۴۰۲',
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800',
      desc: 'فرنچ‌پرس شیشه‌ای، پک دمنوش‌های فله پیرکس، عسل طبیعی سارال و شکلات تلخ بلژیکی در هاردباکس خاکستری زغالی مدرن.'
    },
    {
      id: 6,
      title: 'ست همایش سالانه صنایع مس سرچشمه',
      brand: 'NICICO',
      category: 'industrial',
      date: 'تیر ۱۴۰۲',
      image: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&q=80&w=800',
      desc: 'بسته هدیه مدیریتی نفیس با ظروف مسی الماس‌تراش ساخت دست هنرمندان نامی اصفهان با شناسنامه و پوشش مخمل مجلل داخلی.'
    },
  ];

  const filteredProjects = useMemo(() => {
    if (selectedFilter === 'all') return projects;
    return projects.filter((p) => p.category === selectedFilter);
  }, [selectedFilter]);

  return (
    <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-12 space-y-12">
      {/* Portfolio Header */}
      <div className="text-center md:text-right space-y-4">
        <span className="text-secondary font-bold text-label-sm tracking-wide uppercase bg-secondary-fixed px-4 py-1.5 rounded-full inline-block">نمونه‌کارهای مونو گیفت</span>
        <h1 className="font-display-lg text-3xl md:text-4xl lg:text-5xl text-primary font-extrabold leading-tight">پروژه‌های درخشان و افتخارات همکاری ما</h1>
        <p className="text-body-lg text-on-surface-variant max-w-3xl leading-relaxed text-justify md:text-right">
          ما مفتخریم که در مونو گیفت با برترین هلدینگ‌های دولتی و شرکت‌های مدرن بخش خصوصی در زمینه طراحی و تولید هدایای نفیس سازمانی همکاری داشته‌ایم. هر پروژه داستانی از خلاقیت منحصربه‌فرد، دقت صنعتی و پرستیژ برند کارفرمایان ماست.
        </p>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-3 pb-4 border-b border-surface-container">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setSelectedFilter(filter.id)}
            className={`px-5 py-2.5 rounded-full text-label-sm font-bold transition-all duration-300 ${
              selectedFilter === filter.id
                ? 'bg-primary text-on-primary shadow-md'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            {filter.name}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => setActiveProject(project)}
            className="bg-surface-container-lowest border border-surface-container rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group flex flex-col justify-between"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-surface-container-low">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="bg-surface-container-lowest p-3 rounded-full shadow-lg text-primary transform scale-90 group-hover:scale-100 transition-transform">
                  <ZoomIn size={24} />
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between text-xs text-outline font-semibold">
                <span className="flex items-center gap-1.5">
                  <Building size={14} className="text-secondary" />
                  {project.brand}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  {project.date}
                </span>
              </div>
              <h3 className="text-body-lg font-extrabold text-on-surface group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed text-justify line-clamp-3">
                {project.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeProject && (
        <div className="fixed inset-0 bg-on-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border border-surface-container rounded-3xl overflow-hidden shadow-2xl max-w-2xl w-full relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-4 right-4 bg-surface-container-lowest/80 backdrop-blur hover:bg-surface-container-high p-2 rounded-full text-on-surface z-10 transition-colors"
              aria-label="بستن"
            >
              <X size={20} />
            </button>

            <div className="aspect-[16/10] overflow-hidden bg-surface-container-low">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8 space-y-4">
              <div className="flex flex-wrap gap-4 items-center text-xs text-outline font-semibold">
                <span className="flex items-center gap-1.5 bg-surface px-3 py-1.5 rounded-full text-secondary">
                  <Building size={14} />
                  {activeProject.brand}
                </span>
                <span className="flex items-center gap-1.5 bg-surface px-3 py-1.5 rounded-full">
                  <Calendar size={14} />
                  {activeProject.date}
                </span>
                <span className="flex items-center gap-1.5 bg-surface px-3 py-1.5 rounded-full text-primary">
                  <Tag size={14} />
                  {filters.find((f) => f.id === activeProject.category)?.name}
                </span>
              </div>

              <h3 className="text-title-sm font-extrabold text-on-surface">
                {activeProject.title}
              </h3>

              <p className="text-body-md text-on-surface-variant leading-relaxed text-justify">
                {activeProject.desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
