import React, { useState } from 'react';
import { Phone, Mail, Clock, MapPin, CheckCircle, AlertCircle, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    quantity: '50',
    message: ''
  });

  const [formStatus, setFormStatus] = useState('idle'); // idle, sending, success, error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      setFormStatus('error');
      return;
    }

    setFormStatus('sending');

    setTimeout(() => {
      setFormStatus('success');
      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        company: '',
        quantity: '50',
        message: ''
      });
    }, 1500);
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Header */}
      <section className="bg-surface py-16 lg:py-24 border-b border-surface-container text-center space-y-6">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 max-w-3xl space-y-4">
          <span className="text-secondary font-bold text-label-sm tracking-wide uppercase bg-secondary-fixed px-4 py-1.5 rounded-full inline-block">تماس با ما</span>
          <h1 className="font-display-lg text-4xl md:text-5xl text-primary font-extrabold leading-tight">پاسخگوی سوالات و مشاور امین شما هستیم</h1>
          <p className="font-body-lg text-lg text-on-surface-variant leading-relaxed">
            جهت استعلام قیمت عمده ست‌ها، شخصی‌سازی ویژه، درخواست کاتالوگ چاپی و یا هماهنگی برای برگزاری جلسه پرزنت حضوری نمونه محصولات، با ما در ارتباط باشید.
          </p>
        </div>
      </section>

      {/* Main Bento Contact Grid */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Form */}
        <div className="lg:col-span-7 bg-surface-container-lowest border border-surface-container rounded-3xl p-8 md:p-12 shadow-sm space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-primary">درخواست مشاوره و استعلام قیمت عمده</h2>
            <p className="text-body-md text-on-surface-variant">
              کارشناسان مونو گیفت حداکثر ظرف مدت ۲ ساعت کاری با پروپوزال متناسب با بودجه شما تماس خواهند گرفت.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-label-sm font-bold text-on-surface">نام و نام خانوادگی <span className="text-error">*</span></label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="مثال: علیرضا شایان"
                  className="w-full bg-surface-container-low border border-surface-container-high rounded-xl py-3 px-4 text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-label-sm font-bold text-on-surface">شماره تماس (ترجیحاً موبایل) <span className="text-error">*</span></label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="مثال: ۰۹۱۲۳۴۵۶۷۸۹"
                  className="w-full bg-surface-container-low border border-surface-container-high rounded-xl py-3 px-4 text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-right"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-label-sm font-bold text-on-surface">آدرس ایمیل</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@company.com"
                  className="w-full bg-surface-container-low border border-surface-container-high rounded-xl py-3 px-4 text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-left"
                  dir="ltr"
                />
              </div>

              {/* Company Name */}
              <div className="space-y-2">
                <label className="text-label-sm font-bold text-on-surface">نام سازمان یا شرکت</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="مثال: بانک پاسارگاد"
                  className="w-full bg-surface-container-low border border-surface-container-high rounded-xl py-3 px-4 text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>
            </div>

            {/* Quantity select */}
            <div className="space-y-2">
              <label className="text-label-sm font-bold text-on-surface">تعداد تقریبی مد نظر</label>
              <select
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                className="w-full bg-surface-container-low border border-surface-container-high rounded-xl py-3 px-4 text-body-md focus:border-primary outline-none transition-all"
              >
                <option value="50">بین ۵۰ تا ۱۰۰ عدد</option>
                <option value="100">بین ۱۰۰ تا ۳۰۰ عدد</option>
                <option value="300">بین ۳۰۰ تا ۵۰۰ عدد</option>
                <option value="500">بیشتر از ۵۰۰ عدد</option>
              </select>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label className="text-label-sm font-bold text-on-surface">شرح درخواست و نوع هدایا <span className="text-error">*</span></label>
              <textarea
                name="message"
                required
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="نوع ست‌ها، بودجه حدودی، تاریخ دقیق مناسبت سازمانی خود و هر نوع توضیحات اضافی مربوط به شخصی‌سازی را اینجا بنویسید..."
                className="w-full bg-surface-container-low border border-surface-container-high rounded-xl py-3 px-4 text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-y"
              />
            </div>

            {/* Form Alert States */}
            {formStatus === 'success' && (
              <div className="bg-primary/10 border border-primary text-primary p-4 rounded-xl flex items-center gap-3">
                <CheckCircle size={20} className="shrink-0" />
                <p className="text-label-sm font-bold">درخواست شما با موفقیت ثبت شد! به زودی کارشناسان ما با شما تماس خواهند گرفت.</p>
              </div>
            )}

            {formStatus === 'error' && (
              <div className="bg-error/10 border border-error text-error p-4 rounded-xl flex items-center gap-3">
                <AlertCircle size={20} className="shrink-0" />
                <p className="text-label-sm font-bold">پر کردن فیلدهای ستاره‌دار الزامی است.</p>
              </div>
            )}

            <button
              type="submit"
              disabled={formStatus === 'sending'}
              className="w-full bg-secondary hover:bg-secondary-container disabled:bg-outline text-on-secondary py-3.5 rounded-xl text-label-sm font-extrabold shadow transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Send size={18} />
              <span>{formStatus === 'sending' ? 'در حال ارسال پیام...' : 'ارسال درخواست مشاوره'}</span>
            </button>
          </form>
        </div>

        {/* Sidebar Info & Map representation */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-surface-container-lowest border border-surface-container rounded-3xl p-8 shadow-sm space-y-6">
            <h3 className="text-xl font-extrabold text-primary border-r-4 border-secondary pr-3">اطلاعات دفتر مرکزی</h3>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-secondary-fixed rounded-xl text-secondary shrink-0">
                  <MapPin size={20} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-label-sm font-bold text-on-surface">آدرس حضور</h4>
                  <p className="text-body-md text-on-surface-variant leading-relaxed text-justify">
                    تهران، خیابان ولیعصر، بالاتر از پارک ساعی، برج مونو، طبقه ۶، واحد ۶۰۲
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-secondary-fixed rounded-xl text-secondary shrink-0">
                  <Phone size={20} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-label-sm font-bold text-on-surface">شمارات تماس مستقیم</h4>
                  <p className="text-body-md text-on-surface-variant font-medium" dir="ltr">
                    +98 (21) 8888 1234
                  </p>
                  <p className="text-body-md text-on-surface-variant font-medium" dir="ltr">
                    +98 (21) 8888 5678
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-secondary-fixed rounded-xl text-secondary shrink-0">
                  <Mail size={20} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-label-sm font-bold text-on-surface">ایمیل رسمی</h4>
                  <p className="text-body-md text-on-surface-variant">info@monogift.com</p>
                  <p className="text-body-md text-on-surface-variant">sales@monogift.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-secondary-fixed rounded-xl text-secondary shrink-0">
                  <Clock size={20} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-label-sm font-bold text-on-surface">ساعات کاری مجموعه</h4>
                  <p className="text-body-md text-on-surface-variant">شنبه تا چهارشنبه: ۸:۳۰ الی ۱۷:۰۰</p>
                  <p className="text-body-md text-on-surface-variant">پنج‌شنبه‌ها: ۸:۳۰ الی ۱۳:۰۰</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map Placeholder */}
          <div className="bg-surface-container-lowest border border-surface-container rounded-3xl overflow-hidden shadow-sm aspect-video relative group">
            <div className="absolute inset-0 bg-primary/10 flex flex-col items-center justify-center p-6 text-center space-y-4">
              <MapPin size={40} className="text-secondary animate-bounce" />
              <div className="space-y-1">
                <h4 className="text-body-lg font-bold text-on-surface">دفتر مرکزی مونو گیفت روی نقشه</h4>
                <p className="text-xs text-on-surface-variant">خیابان ولیعصر، بالاتر از پارک ساعی</p>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="bg-primary hover:bg-primary-container text-on-primary text-xs font-bold px-5 py-2.5 rounded-full shadow"
              >
                مشاهده آدرس روی گوگل مپ
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
