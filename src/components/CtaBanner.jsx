import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/company';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-[#071B42] text-white">
      <div className="absolute inset-0">
        <SafeImage
          src={IMAGES.heroVilla}
          alt="Modern architectural residence at twilight"
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071B42] via-[#071B42]/92 to-[#0A2455]/85" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <Reveal className="max-w-3xl">
          <p className="text-[#FFC928] font-display font-semibold text-sm tracking-wider uppercase mb-3">
            Start Your Project
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-tight text-white">
            Ready to Build Something Exceptional?
          </h2>
          <p className="mt-5 text-slate-200 text-[16px] sm:text-[17px] leading-relaxed max-w-2xl">
            Let&apos;s bring your construction vision to life. Partner with GBO Prime Construction
            for quality, reliability, and professional project delivery.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/contact?intent=quote"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#F8B900] hover:bg-[#FFC928] text-[#071B42] font-display font-bold text-sm tracking-wide uppercase rounded-sm transition-colors duration-200 whitespace-nowrap"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/40 hover:border-[#F8B900] hover:text-[#FFC928] text-white font-display font-semibold text-sm tracking-wide uppercase rounded-sm transition-colors duration-200 whitespace-nowrap"
            >
              <span>Contact Our Team</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
