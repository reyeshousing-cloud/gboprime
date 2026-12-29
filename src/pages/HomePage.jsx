import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import {
  COMPANY,
  IMAGES,
  SERVICES,
  ILLUSTRATIVE_PROJECTS,
  BANNER_STRIP_PHOTOS,
} from '../data/company';
import { SafeImage } from '../components/SafeImage';
import { ServiceIcon } from '../components/ServiceIcon';
import { Reveal } from '../components/Reveal';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { DirectorPortrait } from '../components/DirectorPortrait';
import { CtaBanner } from '../components/CtaBanner';
import { ProjectModal } from '../components/ProjectModal';

const ABOUT_PILLARS = [
  'Professional excellence across planning and execution',
  'High-quality construction standards and durable materials',
  'Integrity, transparency, and reliable accountability',
  'Safety and responsible site management practices',
  'Focused client satisfaction from brief to handover',
  'Efficient coordination and timely project delivery',
];

export function HomePage() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div>
      {/* 1. HERO SECTION — Inspired by the top half of the reference banner */}
      <section className="relative bg-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[600px] lg:min-h-[640px]">
          {/* Left Content Panel */}
          <div className="lg:col-span-6 flex flex-col justify-center px-4 sm:px-8 lg:pl-12 lg:pr-10 py-14 lg:py-16 relative z-10 bg-white">
            <p className="text-[13px] font-semibold text-[#0A2455] tracking-wide mb-4">
              {COMPANY.name} <span aria-hidden="true" className="mx-1.5 text-[#F8B900]">·</span> Karu Site, Abuja, Nigeria
            </p>

            <h1
              className="font-display font-extrabold text-[#071B42] leading-[1.06] tracking-tight"
              style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)' }}
            >
              Building Excellence.{' '}
              <span className="text-[#0A2455] block sm:inline">
                Delivering <span className="text-[#D99B00]">Quality.</span>
              </span>
            </h1>

            <p className="mt-5 text-slate-600 text-[16px] leading-[1.7] max-w-xl">
              GBO Prime Construction delivers exceptional construction, civil engineering,
              infrastructure development, and property solutions through quality workmanship,
              innovation, and professional project execution.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#F8B900] hover:bg-[#FFC928] text-[#071B42] font-display font-bold text-sm tracking-wide uppercase rounded-sm transition-colors duration-200 whitespace-nowrap shadow-sm"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact?intent=quote"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white hover:bg-[#071B42] text-[#071B42] hover:text-white border-2 border-[#071B42] font-display font-bold text-sm tracking-wide uppercase rounded-sm transition-colors duration-200 whitespace-nowrap"
              >
                <span>Request a Free Quote</span>
              </Link>
            </div>

            {/* Premium Trust Information Panel (MD + RC Number) */}
            <div className="mt-10 bg-[#071B42] text-white rounded-sm p-5 sm:p-6 max-w-xl shadow-md border-b-4 border-[#F8B900]">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="font-display font-bold text-base sm:text-lg tracking-wide text-white uppercase">
                    {COMPANY.managingDirector}
                  </p>
                  <p className="text-[#FFC928] italic text-sm font-medium mt-0.5">
                    {COMPANY.managingDirectorTitle}
                  </p>
                </div>
                <div className="shrink-0">
                  <span className="inline-block px-4 py-1.5 bg-[#F8B900] text-[#071B42] font-display font-extrabold text-sm tracking-wider uppercase rounded-sm tabular-nums">
                    {COMPANY.rcNumber}
                  </span>
                </div>
              </div>
              <div className="mt-4 pt-3.5 border-t border-white/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-slate-200 tabular-nums">
                {COMPANY.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="inline-flex items-center gap-1.5 hover:text-[#FFC928] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#F8B900]" />
                    <span>{phone.display}</span>
                  </a>
                ))}
                <a
                  href={COMPANY.emailHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#FFC928] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#F8B900]" />
                  <span className="truncate max-w-[240px]">{COMPANY.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Architectural Visual with Signature Gold Diagonal Edge */}
          <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-full flex items-stretch">
            {/* Angled gold ribbon separating white and photo on desktop */}
            <div
              className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-[#F8B900] z-10 hero-clip-diagonal"
              aria-hidden="true"
            />
            <div className="relative w-full h-full lg:ml-4 bg-[#071B42] hero-clip-diagonal overflow-hidden">
              <SafeImage
                src={IMAGES.heroVilla}
                alt="Luxury modern two-story architectural building illuminated warmly at twilight"
                fallbackTitle="GBO Prime Construction"
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
              <div className="hidden lg:block absolute inset-0 bg-gradient-to-tr from-[#071B42]/45 via-transparent to-[#071B42]/15 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. REFERENCE-INSPIRED OVERVIEW STRIP: Services Checklist + 4 Diagonal Photos */}
      <section className="bg-[#F5F6F8] border-y border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Checklist mirroring banner */}
            <div className="lg:col-span-5">
              <div
                className="inline-block bg-[#071B42] text-white font-display font-extrabold text-xl tracking-wider uppercase px-7 py-2.5 border-b-[3px] border-[#F8B900] mb-6"
                style={{ clipPath: 'polygon(0 0, 100% 0, 92% 100%, 0% 100%)' }}
              >
                Our Services
              </div>
              <ul className="space-y-2.5">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      to={`/services#${service.id}`}
                      className="group flex items-start gap-3 text-[15px] font-semibold text-[#071B42] hover:text-[#0A2455] transition-colors"
                    >
                      <span className="mt-0.5 flex items-center justify-center w-5 h-5 rounded-full bg-[#F8B900] text-[#071B42] shrink-0 group-hover:bg-[#FFC928] transition-colors">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span className="group-hover:underline decoration-[#F8B900] underline-offset-4">
                        {service.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right 4 Slanted Diagonal Photo Strips */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3 lg:gap-0">
              {BANNER_STRIP_PHOTOS.map((photo, index) => (
                <div
                  key={photo.alt}
                  className={`relative aspect-[4/3] sm:aspect-[3/4] lg:aspect-[2/3] max-h-[340px] overflow-hidden bg-[#071B42] shadow-md group diagonal-strip ${
                    index > 0 ? 'lg:-ml-3' : ''
                  }`}
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover image-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071B42]/45 via-transparent to-transparent pointer-events-none" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US SECTION */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6 relative">
              <div className="relative h-full min-h-[360px] rounded-sm overflow-hidden shadow-lg bg-[#071B42]">
                <SafeImage
                  src={IMAGES.structuralWorks}
                  alt="Reinforced concrete multi-story construction site under engineering supervision"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B42]/60 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                  <div>
                    <p className="font-display font-bold text-base">Engineering Precision</p>
                    <p className="text-xs text-[#FFC928] tracking-wide">
                      Karu Site, Abuja · {COMPANY.rcNumber}
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="hidden sm:block absolute -bottom-3 -right-3 w-32 h-32 border-r-4 border-b-4 border-[#F8B900] -z-0 pointer-events-none"
                aria-hidden="true"
              />
            </Reveal>

            <Reveal delay={90} className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-[#B88600] font-display font-bold text-sm tracking-wider uppercase mb-2.5">
                About GBO Prime Construction
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#071B42] leading-tight">
                Building the Future with Excellence
              </h2>
              <p className="mt-5 text-slate-600 text-[16px] leading-[1.7]">
                GBO Prime Construction is a professional construction and engineering company
                committed to delivering durable building construction, civil engineering,
                infrastructure development, and property solutions across Abuja and beyond.
              </p>
              <p className="mt-3 text-slate-600 text-[16px] leading-[1.7]">
                From foundation works and road corridors to structural rehabilitation and turnkey
                general contracting, our team approaches every commission with discipline,
                accountability, and respect for client goals.
              </p>

              <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ABOUT_PILLARS.map((pillar) => (
                  <li key={pillar} className="flex items-start gap-2.5 text-[14px] text-[#071B42] font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#F8B900] shrink-0 mt-0.5" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#071B42] hover:bg-[#0A2455] text-white font-display font-bold text-sm tracking-wide uppercase rounded-sm border-b-[3px] border-[#F8B900] transition-colors duration-200"
                >
                  <span>Discover More</span>
                  <ArrowRight className="w-4 h-4 text-[#F8B900]" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES — 7 Detailed Modern Cards */}
      <section className="bg-[#F5F6F8] py-20 lg:py-24 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-[#B88600] font-display font-bold text-sm tracking-wider uppercase mb-2.5">
                Our Services
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#071B42] leading-tight">
                Comprehensive Construction &amp; Engineering Solutions
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#071B42] hover:text-[#B88600] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Full Capabilities</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((service, idx) => (
              <Reveal
                key={service.id}
                delay={idx * 45}
                className={idx === 6 ? 'md:col-span-2 lg:col-span-3' : ''}
              >
                <Link
                  to={`/services#${service.id}`}
                  className={`group flex flex-col ${
                    idx === 6 ? 'lg:flex-row' : ''
                  } h-full bg-white rounded-md overflow-hidden border border-slate-200 hover:border-[#F8B900] shadow-sm hover:shadow-xl transition-all duration-300`}
                >
                  <div
                    className={`relative overflow-hidden bg-[#071B42] ${
                      idx === 6 ? 'aspect-[16/9] lg:aspect-auto lg:w-5/12 min-h-[220px]' : 'aspect-[16/10]'
                    }`}
                  >
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover image-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071B42]/50 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 w-11 h-11 rounded-sm bg-[#071B42]/92 text-[#F8B900] flex items-center justify-center shadow-md group-hover:bg-[#F8B900] group-hover:text-[#071B42] transition-colors duration-200">
                      <ServiceIcon name={service.icon} className="w-5 h-5" />
                    </span>
                  </div>

                  <div
                    className={`p-6 sm:p-7 flex flex-col flex-1 ${
                      idx === 6 ? 'lg:justify-center lg:p-10' : ''
                    }`}
                  >
                    <span className="text-xs font-display font-bold text-[#B88600] tabular-nums mb-2">
                      {service.number}. Service Discipline
                    </span>
                    <h3 className="font-display font-bold text-xl text-[#071B42] group-hover:text-[#0A2455] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-slate-600 text-[14.5px] leading-relaxed flex-1">
                      {service.shortDesc}
                    </p>
                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[13px] font-display font-bold text-[#071B42] group-hover:text-[#B88600] transition-colors">
                      <span>Explore Scope</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED PROJECTS PORTFOLIO PREVIEW */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-6">
            <div>
              <p className="text-[#B88600] font-display font-bold text-sm tracking-wider uppercase mb-2.5">
                Our Projects
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#071B42] leading-tight">
                Turning Vision into Lasting Structures.
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#071B42] hover:text-[#B88600] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Filter All Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <p className="text-[13.5px] text-slate-500 mb-12 max-w-3xl">
            Portfolio notice: The entries below are clearly marked illustrative placeholders
            representing our core construction categories until official project photography and
            case details are published.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {ILLUSTRATIVE_PROJECTS.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 45}>
                <article className="group h-full flex flex-col bg-white rounded-md overflow-hidden border border-slate-200 hover:border-[#071B42] shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-[16/11] overflow-hidden bg-[#071B42]">
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover image-zoom"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="text-xs font-semibold text-slate-500 mb-2">
                      <span className="text-[#B88600] uppercase tracking-wide">{project.category}</span>
                      <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                      <span>Illustrative</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#071B42] leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-slate-600 text-[14px] leading-relaxed flex-1">
                      {project.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="mt-5 inline-flex items-center gap-2 text-[13px] font-display font-bold text-[#071B42] hover:text-[#B88600] uppercase tracking-wide transition-colors w-fit"
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US — Signature Deep Navy 4-Pillar Section */}
      <WhyChooseSection />

      {/* 7. MANAGING DIRECTOR SPOTLIGHT */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-4">
              <DirectorPortrait className="aspect-[4/5] w-full max-w-sm mx-auto lg:mx-0 shadow-lg" />
            </Reveal>

            <Reveal delay={90} className="lg:col-span-8">
              <p className="text-[#B88600] font-display font-bold text-sm tracking-wider uppercase mb-2.5">
                Leadership
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#071B42] leading-tight">
                {COMPANY.managingDirector}
              </h2>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <span className="text-[#0A2455] font-display font-semibold text-base italic">
                  {COMPANY.managingDirectorTitle}
                </span>
                <span className="inline-block px-3 py-1 bg-[#F8B900] text-[#071B42] font-display font-bold text-xs tracking-wider uppercase rounded-sm tabular-nums">
                  {COMPANY.rcNumber}
                </span>
              </div>

              <div className="mt-6 h-[2px] w-20 bg-[#F8B900]" />

              <p className="mt-6 text-slate-600 text-[16px] leading-[1.75] max-w-2xl">
                Leading GBO Prime Construction with a steadfast focus on disciplined execution,
                quality workmanship, and transparent client stewardship. Every residential build,
                commercial structure, road corridor, and drainage project is guided by personal
                accountability and a commitment to lasting engineering standards.
              </p>

              <p className="mt-4 text-slate-600 text-[16px] leading-[1.75] max-w-2xl">
                Our promise remains simple and direct: listen closely to client requirements,
                uphold safe and responsible construction practices, and deliver durable results
                that stand the test of time.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/team"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#071B42] hover:bg-[#0A2455] text-white font-display font-bold text-xs tracking-wide uppercase rounded-sm transition-colors"
                >
                  <span>Meet Our Leadership</span>
                  <ArrowRight className="w-4 h-4 text-[#F8B900]" />
                </Link>
                <a
                  href={COMPANY.phones[0].href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#071B42] hover:text-[#B88600] tabular-nums transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F8B900]" />
                  <span>{COMPANY.phones[0].display}</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. CALL-TO-ACTION BANNER */}
      <CtaBanner />

      {/* 9. DIRECT CONTACT STRIP */}
      <section className="bg-[#F5F6F8] py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="text-[#B88600] font-display font-bold text-sm tracking-wider uppercase mb-2">
                Contact Us
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#071B42]">
                Let&apos;s Discuss Your Next Project
              </h2>
              <p className="mt-3 text-slate-600 text-[15px] leading-relaxed">
                Reach out to our Abuja office directly by phone, email, WhatsApp, or through our
                project inquiry page.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#F8B900] hover:bg-[#FFC928] text-[#071B42] font-display font-bold text-xs tracking-wide uppercase rounded-sm transition-colors"
              >
                <span>Open Inquiry Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-sm border border-slate-200">
                <Phone className="w-5 h-5 text-[#F8B900] mb-3" />
                <h3 className="font-display font-bold text-sm text-[#071B42] mb-2">Phone</h3>
                <div className="space-y-1 text-[14px] text-slate-600 tabular-nums">
                  {COMPANY.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="block hover:text-[#071B42] font-medium"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-sm border border-slate-200">
                <Mail className="w-5 h-5 text-[#F8B900] mb-3" />
                <h3 className="font-display font-bold text-sm text-[#071B42] mb-2">Email</h3>
                <a
                  href={COMPANY.emailHref}
                  className="text-[13.5px] text-slate-600 hover:text-[#071B42] font-medium break-all"
                >
                  {COMPANY.email}
                </a>
              </div>

              <div className="bg-white p-6 rounded-sm border border-slate-200">
                <MapPin className="w-5 h-5 text-[#F8B900] mb-3" />
                <h3 className="font-display font-bold text-sm text-[#071B42] mb-2">Office</h3>
                <p className="text-[13.5px] text-slate-600 leading-snug mb-2">
                  {COMPANY.fullAddress}
                </p>
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-display font-bold text-[#0A2455] hover:text-[#B88600]"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
