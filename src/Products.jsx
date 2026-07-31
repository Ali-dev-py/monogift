import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Grid, List, Check, ArrowUpDown } from 'lucide-react';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState(3000000); // Max budget
  const [sortBy, setSortBy] = useState('popular'); // popular, price-asc, price-desc

  const categories = [
    { id: 'all', name: 'همه محصولات' },
    { id: 'executive', name: 'ست‌های مدیریتی لوکس' },
    { id: 'digital', name: 'هدایای دیجیتال و مدرن' },
    { id: 'reception', name: 'ست‌های پذیرایی و نفیس' },
    { id: 'eco', name: 'هدایای خلاقانه و اکو' },
  ];

  const products = [
    {
      id: 1,
      title: 'ست هدیه رادین (مدیریتی لوکس)',
      category: 'executive',
      price: 1850000,
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400',
      tag: 'پیشنهاد ویژه',
      desc: 'شامل کیف پول چرم طبیعی، روان‌نویس برند پیر کاردین، سررسید وزیری نفیس و جعبه مغناطیسی هاردباکس.'
    },
    {
      id: 2,
      title: 'پک دیجیتال پاورپلاس (۳ تکه)',
      category: 'digital',
      price: 2450000,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400',
      tag: 'پرفروش',
      desc: 'شامل پاوربانک ۱۰۰۰۰ میلی‌آمپر فست شارژ، کابل کنفی ۳ کاره، فلش مموری ۶۴ گیگابایت فلزی شیک.'
    },
    {
      id: 3,
      title: 'ست چای و دمنوش مهرآیین',
      category: 'reception',
      price: 1350000,
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=400',
      tag: 'اصیل ایرانی',
      desc: 'شامل فرنچ پرس شیشه‌ای نشکن، ۳ نوع دمنوش طبیعی در ظروف پیرکس شیک، نبات زعفرانی و قاشق چوبی.'
    },
    {
      id: 4,
      title: 'ست گلدان و تقویم رومیزی چوبی',
      category: 'eco',
      price: 780000,
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=40&w=400',
      tag: 'دوستدار طبیعت',
      desc: 'تولید شده از چوب راش فرآوری شده، گلدان شیشه‌ای لوله آزمایشگاهی به همراه گیاه طبیعی پتوس ماندگار.'
    },
    {
      id: 5,
      title: 'ست مدیریتی ترمه و قلم مسین',
      category: 'reception',
      price: 2950000,
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=400',
      tag: 'صنایع دستی نفیس',
      desc: 'رومیزی ترمه ابریشم شناسنامه‌دار یزد، روان‌نویس با بدنه قلم‌زنی مس دست‌ساز در بسته‌بندی مخمل سرمه‌ای.'
    },
    {
      id: 6,
      title: 'اسپیکر چوبی و شارژر بی‌سیم اکو',
      category: 'digital',
      price: 1950000,
      image: 'https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&q=80&w=400',
      tag: 'تکنولوژی سبز',
      desc: 'بدنه ساخته شده از چوب طبیعی بامبو، اسپیکر بلوتوث ۵.۰ قوی و پد شارژر وایرلس فست یکپارچه.'
    },
    {
      id: 7,
      title: 'سررسید چرم طبیعی نفیس اروپایی',
      category: 'executive',
      price: 650000,
      image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&q=80&w=400',
      tag: 'شیک و کاربردی',
      desc: 'جلد چرم گاو طبیعی مرغوب، کاغذ ۸۰ گرمی کرم اروپایی، صحافی دوخت فوق‌العاده با دوام و ماندگاری بالا.'
    },
    {
      id: 8,
      title: 'ماگ سفری استیل دوجداره دماسنج‌دار',
      category: 'eco',
      price: 490000,
      image: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&q=80&w=400',
      tag: 'پرفروش',
      desc: 'استیل ۳۱۶ ضدزنگ، درب واشر دار کاملاً عایق، صفحه نمایشگر لمسی هوشمند دمای مایع روی درب.'
    }
  ];

  // Filtering & Sorting logic
  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const matchesPrice = p.price <= priceRange;
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.desc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesPrice && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, priceRange, searchQuery, sortBy]);

  const formatPrice = (price) => {
    return price.toLocaleString('fa-IR') + ' تومان';
  };

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    setSearchParams({ category: catId });
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-12 space-y-12">
      {/* Page Header */}
      <div className="text-center md:text-right space-y-4">
        <h1 className="font-display-lg text-3xl md:text-4xl lg:text-5xl text-primary font-extrabold">هدایای تبلیغاتی و ست‌های هدیه سازمانی</h1>
        <p className="text-body-lg text-on-surface-variant max-w-3xl">
          مجموعه‌ای متمایز و نفیس از هدایای شرکتی با کیفیت گارانتی شده، تنوع رنگ بالا و بسته‌بندی‌های خیره‌کننده هاردباکس. تمامی محصولات قابلیت حک لیزری لوگوی شما را دارند.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-surface-container shadow-sm h-fit space-y-8">
          <div className="flex items-center justify-between pb-4 border-b border-surface-container">
            <h3 className="text-body-lg font-bold text-on-surface flex items-center gap-2">
              <SlidersHorizontal size={20} className="text-primary" />
              <span>فیلترهای پیشرفته</span>
            </h3>
            <button
              onClick={() => {
                setSearchQuery('');
                handleCategorySelect('all');
                setPriceRange(3000000);
                setSortBy('popular');
              }}
              className="text-xs text-secondary hover:underline font-semibold"
            >
              حذف همه
            </button>
          </div>

          {/* Search Box */}
          <div className="space-y-3">
            <label className="text-label-sm font-bold text-on-surface">جستجوی محصول</label>
            <div className="relative">
              <input
                type="text"
                placeholder="نام هدیه یا قطعه..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-surface-container-low border border-surface-container-high rounded-xl py-2.5 pr-10 pl-4 text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              />
              <Search className="absolute right-3 top-3 text-outline" size={18} />
            </div>
          </div>

          {/* Category List */}
          <div className="space-y-3">
            <label className="text-label-sm font-bold text-on-surface">دسته‌بندی‌ها</label>
            <div className="space-y-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.id)}
                  className={`w-full flex items-center justify-between py-2 px-3 rounded-lg text-body-md transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-primary/10 text-primary font-bold'
                      : 'text-on-surface-variant hover:bg-surface-container-low'
                  }`}
                >
                  <span>{cat.name}</span>
                  {selectedCategory === cat.id && <Check size={16} />}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-3">
            <div className="flex justify-between text-label-sm font-bold">
              <span className="text-on-surface">حداکثر بودجه:</span>
              <span className="text-secondary font-semibold" dir="ltr">{formatPrice(priceRange)}</span>
            </div>
            <input
              type="range"
              min="400000"
              max="3000000"
              step="50000"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-secondary"
            />
            <div className="flex justify-between text-xs text-outline">
              <span>۴۰۰ هزار تومان</span>
              <span>۳ میلیون تومان</span>
            </div>
          </div>
        </div>

        {/* Product Grid Area */}
        <div className="lg:col-span-3 space-y-6">
          {/* Top Sort Bar */}
          <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-body-md text-on-surface-variant font-medium">
              یافت شده: <span className="text-primary font-bold">{filteredProducts.length} محصول لوکس</span>
            </div>
            <div className="flex items-center gap-3">
              <ArrowUpDown size={18} className="text-outline" />
              <span className="text-label-sm font-bold text-on-surface">مرتب‌سازی:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-surface-container-low border border-surface-container-high text-body-md rounded-xl py-1.5 px-3 outline-none focus:border-primary transition-all"
              >
                <option value="popular">محبوب‌ترین‌ها</option>
                <option value="price-asc">ارزان‌ترین ابتدا</option>
                <option value="price-desc">گران‌ترین ابتدا</option>
              </select>
            </div>
          </div>

          {/* Products List */}
          {filteredProducts.length === 0 ? (
            <div className="bg-surface-container-lowest border border-surface-container rounded-2xl p-12 text-center space-y-4">
              <div className="text-4xl">🔍</div>
              <h3 className="text-body-lg font-bold text-on-surface">هیچ هدیه‌ای با فیلترهای انتخابی شما پیدا نشد!</h3>
              <p className="text-body-md text-on-surface-variant max-w-md mx-auto">
                می‌توانید محدوده قیمت بودجه خود را افزایش دهید یا فیلتر دسته‌بندی را تغییر دهید. همچنین برای طراحی و سفارشی‌سازی کاملاً اختصاصی ست‌ها می‌توانید با ما تماس بگیرید.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  className="bg-surface-container-lowest border border-surface-container rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div className="relative aspect-square overflow-hidden bg-surface-container-low">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                    />
                    {p.tag && (
                      <span className="absolute top-3 right-3 bg-secondary text-on-secondary px-3 py-1 rounded-full text-[10px] font-bold shadow">
                        {p.tag}
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h4 className="text-body-lg font-extrabold text-on-surface group-hover:text-primary transition-colors">
                        {p.title}
                      </h4>
                      <p className="text-xs text-on-surface-variant leading-relaxed text-justify line-clamp-3">
                        {p.desc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-surface-container-high flex items-center justify-between">
                      <div className="text-xs text-outline font-medium">قیمت واحد پایه:</div>
                      <div className="text-body-md font-extrabold text-secondary">
                        {formatPrice(p.price)}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <button className="w-full bg-primary hover:bg-primary-container text-on-primary py-2.5 rounded-xl text-label-sm font-bold transition-all duration-200">
                      ثبت سفارش و استعلام قیمت عمده
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
