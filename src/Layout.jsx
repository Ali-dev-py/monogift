import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X, Phone, Mail, Award, MapPin, Share2 } from 'lucide-react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { name: 'صفحه اصلی', path: '/' },
    { name: 'محصولات', path: '/products' },
    { name: 'خدمات', path: '/services' },
    { name: 'نمونه‌کارها', path: '/portfolio' },
    { name: 'درباره ما', path: '/about' },
    { name: 'تماس با ما', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background selection:bg-secondaryselection:text-on-secondary">
      {/* Top Header Navigation */}
      <header className="sticky top-0 w-full z-50 bg-surface-container-lowest/95 backdrop-blur-md shadow-sm transition-all duration-300">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display-lg text-2xl md:text-3xl font-extrabold text-primary tracking-tight">Mono Gift</span>
            <span className="text-secondary text-xs bg-secondary-fixed px-2 py-0.5 rounded-full font-bold">مونو گیفت</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item, idx) => (
              <NavLink
                key={idx}
                to={item.path}
                className={({ isActive }) =>
                  `font-body-md text-body-md transition-all duration-200 pb-1 border-b-2 hover:text-secondary ${
                    isActive
                      ? 'text-secondary font-semibold border-secondary'
                      : 'text-on-surface-variant border-transparent'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Consultation Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/contact"
              className="bg-primary text-on-primary hover:bg-primary-container px-6 py-2.5 rounded-full text-label-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              درخواست مشاوره رایگان
            </Link>
          </div>

          {/* Hamburger Menu Icon */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-on-surface hover:text-primary transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-surface-container-lowest border-b border-surface-container-high shadow-lg transition-all duration-300 z-40">
            <nav className="flex flex-col p-6 gap-4">
              {navItems.map((item, idx) => (
                <NavLink
                  key={idx}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-body-lg font-medium py-2 px-4 rounded-lg transition-all ${
                      isActive
                        ? 'bg-secondary-fixed text-on-secondary-fixed-variant font-bold'
                        : 'text-on-surface-variant hover:bg-surface-container-low'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="mt-2 text-center bg-primary text-on-primary py-3 rounded-lg text-label-sm font-bold shadow-md"
              >
                درخواست مشاوره رایگان
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Luxury Footer Component */}
      <footer className="bg-surface-container-highest border-t border-surface-container-high text-on-surface-variant pt-16 pb-8">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <span className="font-display-lg text-2xl font-extrabold text-primary">Mono Gift</span>
            </Link>
            <p className="text-body-md text-on-surface-variant leading-relaxed text-justify">
              مونو گیفت، پیشرو در طراحی، تولید و تامین هدایای تبلیغاتی لوکس و ست‌های سازمانی خلاقانه. ما هنر قدردانی و هویت برند شما را به یک تجربه ماندگار تبدیل می‌کنیم.
            </p>
            <div className="flex gap-4">
              <span className="p-2.5 bg-surface rounded-full text-primary hover:bg-primary-container hover:text-on-primary transition-all duration-300 cursor-pointer">
                <Share2 size={18} />
              </span>
              <span className="p-2.5 bg-surface rounded-full text-primary hover:bg-primary-container hover:text-on-primary transition-all duration-300 cursor-pointer">
                <Award size={18} />
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-title-sm font-bold text-on-surface border-r-4 border-secondary pr-3">دسترسی سریع</h4>
            <ul className="space-y-3 pr-4">
              {navItems.slice(0, 4).map((item, idx) => (
                <li key={idx}>
                  <Link to={item.path} className="text-body-md hover:text-secondary hover:translate-x-[-4px] inline-block transition-all">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="text-title-sm font-bold text-on-surface border-r-4 border-secondary pr-3">قوانین و پشتیبانی</h4>
            <ul className="space-y-3 pr-4">
              <li>
                <Link to="/about" className="text-body-md hover:text-secondary hover:translate-x-[-4px] inline-block transition-all">
                  داستان مونو گیفت
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-body-md hover:text-secondary hover:translate-x-[-4px] inline-block transition-all">
                  شخصی‌سازی هدایا
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-body-md hover:text-secondary hover:translate-x-[-4px] inline-block transition-all">
                  سوالات متداول
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-body-md hover:text-secondary hover:translate-x-[-4px] inline-block transition-all">
                  راهنمای سفارش عمده
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-title-sm font-bold text-on-surface border-r-4 border-secondary pr-3">اطلاعات تماس</h4>
            <ul className="space-y-3 pr-4">
              <li className="flex items-start gap-2.5 text-body-md">
                <MapPin size={18} className="text-secondary shrink-0 mt-1" />
                <span>تهران، خیابان ولیعصر، بالاتر از پارک ساعی، برج مونو، طبقه ۶</span>
              </li>
              <li className="flex items-center gap-2.5 text-body-md">
                <Phone size={18} className="text-secondary shrink-0" />
                <span dir="ltr">+98 (21) 8888-1234</span>
              </li>
              <li className="flex items-center gap-2.5 text-body-md">
                <Mail size={18} className="text-secondary shrink-0" />
                <span>info@monogift.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-surface-container-high flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant/80">
          <p>© {new Date().getFullYear()} مونو گیفت. تمامی حقوق مادی و معنوی محفوظ است.</p>
          <div className="flex gap-6">
            <Link to="/about" className="hover:text-secondary">سیاست حریم خصوصی</Link>
            <Link to="/about" className="hover:text-secondary">شرایط استفاده</Link>
            <Link to="/contact" className="hover:text-secondary">نقشه سایت</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
