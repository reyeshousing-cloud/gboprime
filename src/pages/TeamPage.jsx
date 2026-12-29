import { Link } from 'react-router-dom';
import { Phone, Mail, ArrowRight, ShieldCheck, Compass, HardHat, Users } from 'lucide-react';
import { COMPANY, IMAGES } from '../data/company';
import { PageHeader } from '../components/PageHeader';
import { DirectorPortrait } from '../components/DirectorPortrait';
import { CtaBanner } from '../components/CtaBanner';
import { Reveal } from '../components/Reveal';

const DISCIPLINES = [
  {
    icon: Compass,
    title: 'Engineering & Planning',
    description:
      'Methodical scheduling, drawing interpretation, and site coordination supporting accurate structural and civil works.',
  },
  {
    icon: HardHat,
    title: 'Site Supervision & Safety',
    description:
      'Active on-site oversight dedicated to safe work zones, disciplined crew practices, and responsible execution.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    description:
      'Careful material verification, formwork checks, and workmanship monitoring across every construction phase.',
  },
  {
    icon: Users,
    title: 'Client Relations',
    description:
      'Clear progress communication, transparent expectations, and responsive support from brief to handover.',
  },
];

export function TeamPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="Our Team"
        title="Leadership Driven by Accountability"
        subtitle="Guided by direct leadership commitment to quality workmanship, honest stewardship, and professional project delivery."
        image={IMAGES.structuralWorks}
      />

      {/* Executive Spotlight */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <DirectorPortrait className="aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 shadow-xl" />
            </Reveal>

            <Reveal delay={90} className="lg:col-span-7">
              <p className="text-[#B88600] font-display font-bold text-sm tracking-wider uppercase mb-2.5">
                Executive Leadership
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#071B42] leading-tight">
                {COMPANY.managingDirector}
              </h2>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <span className="text-[#0A2455] font-display font-semibold text-lg italic">
                  {COMPANY.managingDirectorTitle}
                </span>
                <span className="inline-block px-3.5 py-1 bg-[#F8B900] text-[#071B42] font-display font-bold text-xs tracking-wider uppercase rounded-sm tabular-nums">
                  {COMPANY.rcNumber}
                </span>
              </div>

              <div className="mt-6 h-[2px] w-20 bg-[#F8B900]" />

              <div className="mt-6 space-y-4 text-slate-600 text-[16px] leading-[1.75] max-w-2xl">
                <p>
                  As Managing Director of GBO Prime Construction,{' '}
                  <strong className="text-[#071B42]">{COMPANY.managingDirector}</strong> leads the
                  company with a clear mandate: delivering construction and civil engineering work
                  defined by integrity, reliability, and measurable quality.
                </p>
                <p>
                  From initial project scoping through site mobilization and final completion,
                  executive oversight emphasizes strict safety consciousness, disciplined
                  coordination, and direct responsiveness to client priorities.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-6">
                <a
                  href={COMPANY.phones[0].href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#071B42] hover:text-[#B88600] tabular-nums transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F8B900]" />
                  <span>{COMPANY.phones[0].display}</span>
                </a>
                <a
                  href={COMPANY.emailHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#071B42] hover:text-[#B88600] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#F8B900]" />
                  <span>{COMPANY.email}</span>
                </a>
              </div>

              <div className="mt-8">
                <Link
                  to="/contact?intent=quote"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#F8B900] hover:bg-[#FFC928] text-[#071B42] font-display font-bold text-sm tracking-wide uppercase rounded-sm transition-colors"
                >
                  <span>Schedule a Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Operational Disciplines */}
      <section className="bg-[#F5F6F8] py-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-[#B88600] font-display font-bold text-sm tracking-wider uppercase mb-2.5">
              How We Operate
            </p>
            <h2 className="font-display font-bold text-3xl text-[#071B42]">
              Core Project Delivery Disciplines
            </h2>
            <p className="mt-3 text-slate-600 text-[15.5px] leading-relaxed">
              Every project brings together dedicated technical functions aligned under one clear
              standard of accountability.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DISCIPLINES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={idx * 60}
                  className="bg-white p-7 rounded-md border border-slate-200 hover:border-[#F8B900] transition-colors"
                >
                  <div className="w-12 h-12 rounded-sm bg-[#071B42] text-[#F8B900] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#071B42] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-[14px] leading-relaxed">{item.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
