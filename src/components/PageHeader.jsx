import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { IMAGES } from '../data/company';

export function PageHeader({ title, subtitle, breadcrumb, image = IMAGES.civilBridge }) {
  return (
    <section className="relative bg-[#071B42] text-white overflow-hidden">
      <div className="absolute inset-0">
        <SafeImage
          src={image}
          alt={title}
          className="w-full h-full object-cover opacity-25"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071B42] via-[#071B42]/92 to-[#0A2455]/82" />
      </div>

      {/* Architectural gold accent diagonal on far right */}
      <div
        className="hidden lg:block absolute right-0 top-0 bottom-0 w-24 bg-[#F8B900]/90"
        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0% 100%)' }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-300 mb-5">
          <Link to="/" className="hover:text-[#FFC928] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#F8B900]" />
          <span className="text-[#FFC928]">{breadcrumb}</span>
        </nav>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-slate-200 text-[16px] sm:text-[17px] leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>

      <div className="relative h-1 w-full bg-gradient-to-r from-[#F8B900] via-[#FFC928] to-[#0A2455]" />
    </section>
  );
}
