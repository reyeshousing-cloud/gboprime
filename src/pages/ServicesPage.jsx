import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { SERVICES, IMAGES } from '../data/company';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { ServiceIcon } from '../components/ServiceIcon';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { CtaBanner } from '../components/CtaBanner';
import { Reveal } from '../components/Reveal';

export function ServicesPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const timer = setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        const yOffset = -96;
        const y = target.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 80);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <div>
      <PageHeader
        breadcrumb="Services"
        title="Comprehensive Construction & Engineering Solutions"
        subtitle="Seven specialized service divisions supporting residential, commercial, industrial, and public infrastructure requirements across Nigeria."
        image={IMAGES.roadConstruction}
      />

      {/* Quick Anchor Jump Bar */}
      <section className="bg-[#F5F6F8] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-wrap items-center gap-2">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="px-3.5 py-2 text-xs font-display font-semibold text-[#071B42] bg-white hover:bg-[#071B42] hover:text-white border border-slate-200 rounded-sm transition-colors whitespace-nowrap"
              >
                <span className="text-[#B88600] mr-1.5 tabular-nums">{service.number}.</span>
                {service.title.split('&')[0].trim()}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Alternating Service Sections */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-28">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <Reveal key={service.id}>
                <article
                  id={service.id}
                  className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch"
                >
                  <div
                    className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}
                  >
                    <div className="relative h-full min-h-[300px] aspect-[4/3] lg:aspect-auto rounded-md overflow-hidden shadow-lg bg-[#071B42] group">
                      <SafeImage
                        src={service.image}
                        alt={service.imageAlt}
                        fallbackTitle={service.title}
                        className="w-full h-full object-cover image-zoom"
                      />
                      <div className="absolute top-5 left-5 w-12 h-12 rounded-sm bg-[#071B42]/92 text-[#F8B900] flex items-center justify-center shadow-md">
                        <ServiceIcon name={service.icon} className="w-6 h-6" />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 flex flex-col justify-center ${
                      isReversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <span className="font-display font-bold text-sm text-[#B88600] tracking-wider uppercase tabular-nums mb-2">
                      {service.number}. Service Area
                    </span>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#071B42] leading-tight">
                      {service.title}
                    </h2>
                    <div className="mt-4 h-[2px] w-16 bg-[#F8B900]" />
                    <p className="mt-5 text-slate-600 text-[16px] leading-[1.7]">
                      {service.shortDesc}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[14.5px] text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#F8B900] shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <Link
                        to={`/contact?intent=quote&service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#F8B900] hover:bg-[#FFC928] text-[#071B42] font-display font-bold text-xs tracking-wide uppercase rounded-sm transition-colors"
                      >
                        <span>Request Quote for This Service</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <WhyChooseSection />
      <CtaBanner />
    </div>
  );
}
