import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, FileCheck2, MapPin } from 'lucide-react';
import { COMPANY, IMAGES } from '../data/company';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { CtaBanner } from '../components/CtaBanner';
import { Reveal } from '../components/Reveal';

const COMMITMENTS = [
  'Delivering solid workmanship aligned with engineering specifications',
  'Operating with integrity, clarity, and accountable project oversight',
  'Prioritizing worker, client, and community safety at every site',
  'Coordinating materials, schedules, and supervision efficiently',
  'Building resilient infrastructure for long-term functional value',
  'Maintaining responsive communication from consultation to handover',
];

export function AboutPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="About Us"
        title="Building the Future with Excellence"
        subtitle="Dedicated to quality construction, civil engineering, infrastructure delivery, and dependable general contracting in Abuja, Nigeria."
        image={IMAGES.structuralWorks}
      />

      {/* Company Overview */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-[#B88600] font-display font-bold text-sm tracking-wider uppercase mb-2.5">
                Who We Are
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#071B42] leading-tight">
                {COMPANY.name}
              </h2>
              <p className="mt-5 text-slate-600 text-[16px] leading-[1.75]">
                GBO Prime Construction is a registered construction and civil engineering company
                headquartered at Karu Site, Abuja. Led by Managing Director{' '}
                <strong className="text-[#071B42]">{COMPANY.managingDirector}</strong>, our company
                delivers building construction, structural works, road rehabilitation, stormwater
                drainage, renovation, project management, and property development solutions.
              </p>
              <p className="mt-4 text-slate-600 text-[16px] leading-[1.75]">
                We approach every commission — whether a private residence, commercial structure,
                or civil infrastructure corridor — with professionalism, structural discipline,
                and an unwavering commitment to delivering lasting quality.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-200">
                <div className="flex items-start gap-3">
                  <FileCheck2 className="w-5 h-5 text-[#F8B900] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                      Registration Number
                    </p>
                    <p className="font-display font-bold text-[#071B42] tabular-nums">
                      {COMPANY.rcNumber}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F8B900] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                      Head Office
                    </p>
                    <p className="font-display font-bold text-[#071B42] text-sm">
                      Karu Site, Abuja, Nigeria
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-6">
              <div className="h-full min-h-[360px] rounded-sm overflow-hidden shadow-lg bg-[#071B42]">
                <SafeImage
                  src={IMAGES.renovationBuilding}
                  alt="Modern commercial building facade renovation with glass curtain wall"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Commitments & Mission/Vision */}
      <section className="bg-[#F5F6F8] py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <Reveal className="lg:col-span-6 bg-white p-8 sm:p-10 rounded-md border border-slate-200">
              <h3 className="font-display font-bold text-2xl text-[#071B42] mb-4">
                Our Mission
              </h3>
              <p className="text-slate-600 text-[15.5px] leading-[1.75]">
                To provide dependable construction, civil engineering, and property development
                services built on structural excellence, responsible safety practices, honest
                communication, and disciplined project execution that earns enduring client trust.
              </p>
            </Reveal>

            <Reveal delay={70} className="lg:col-span-6 bg-[#071B42] text-white p-8 sm:p-10 rounded-md">
              <h3 className="font-display font-bold text-2xl text-[#FFC928] mb-4">
                Our Standards of Execution
              </h3>
              <ul className="space-y-3">
                {COMMITMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14.5px] text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#F8B900] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Official Corporate Identity Profile Banner */}
          <Reveal className="mt-14 bg-white p-6 sm:p-8 rounded-md border border-slate-200 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <p className="text-[#B88600] font-display font-bold text-xs tracking-wider uppercase mb-1">
                  Corporate Profile
                </p>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#071B42]">
                  Official Brand Identity &amp; Services Summary
                </h3>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#071B42] hover:text-[#B88600] whitespace-nowrap"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="rounded-sm overflow-hidden border border-slate-200 bg-[#071B42]">
              <SafeImage
                src={IMAGES.referenceBanner}
                alt="GBO Prime Construction official brand identity and services banner"
                fallbackTitle="GBO Prime Construction Brand Identity"
                className="w-full h-auto object-contain"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <WhyChooseSection />
      <CtaBanner />
    </div>
  );
}
