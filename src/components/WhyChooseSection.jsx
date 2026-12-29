import { CORE_VALUES, COMPANY } from '../data/company';
import { ServiceIcon } from './ServiceIcon';
import { Reveal } from './Reveal';

export function WhyChooseSection() {
  return (
    <section className="relative bg-[#071B42] text-white overflow-hidden">
      {/* Top curved gold-accent edge inspired by reference banner */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#0A2455] via-[#F8B900] to-[#0A2455]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[#FFC928] font-display font-semibold text-sm tracking-wider uppercase mb-2.5">
            Our Foundation
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
            Why Choose GBO Prime Construction?
          </h2>
          <p className="mt-4 text-slate-300 text-[16px] leading-relaxed">
            Every project is guided by four enduring standards reflected across our planning,
            engineering execution, and client delivery.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {CORE_VALUES.map((value, idx) => (
            <Reveal
              key={value.id}
              delay={idx * 70}
              className={`flex flex-col items-center text-center px-6 py-4 ${
                idx < CORE_VALUES.length - 1
                  ? 'lg:border-r lg:border-[#F8B900]/40'
                  : ''
              }`}
            >
              <div className="w-16 h-16 rounded-full bg-[#F8B900]/10 border border-[#F8B900]/40 flex items-center justify-center mb-5 text-[#F8B900]">
                <ServiceIcon name={value.icon} className="w-8 h-8" />
              </div>
              <h3 className="font-display font-bold text-[17px] tracking-wide uppercase text-white mb-3">
                {value.title}
              </h3>
              <p className="text-slate-300 text-[14px] leading-relaxed max-w-xs">
                {value.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Gold bottom ribbon mirroring reference banner tagline bar */}
      <div className="bg-[#071B42] pb-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#F8B900] text-[#071B42] font-display font-extrabold text-sm sm:text-base tracking-[0.14em] uppercase text-center py-3.5 px-6 rounded-sm shadow-md">
            {COMPANY.tagline}
          </div>
        </div>
      </div>
    </section>
  );
}
