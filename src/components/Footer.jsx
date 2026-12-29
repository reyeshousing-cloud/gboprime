import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';
import { COMPANY, NAV_LINKS, SERVICES } from '../data/company';
import { BrandLogoFull } from './BrandLogo';

export function Footer() {
  return (
    <footer className="bg-[#071B42] text-white">
      {/* Gold accent top divider */}
      <div className="h-1 w-full bg-gradient-to-r from-[#0A2455] via-[#F8B900] to-[#0A2455]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogoFull theme="light" className="w-48 items-start" />
            </Link>
            <p className="text-slate-300 text-[15px] leading-relaxed max-w-sm">
              Delivering building construction, civil engineering, road infrastructure,
              drainage, and property development solutions with integrity and lasting quality.
            </p>
            <div className="inline-block px-3.5 py-1.5 bg-[#F8B900] text-[#071B42] font-display font-bold text-xs tracking-wider uppercase rounded-sm tabular-nums">
              {COMPANY.rcNumber}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-[15px] text-[#FFC928] tracking-wide mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 hover:text-[#FFC928] text-[14px] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-[15px] text-[#FFC928] tracking-wide mb-5">
              Our Services
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-slate-300 hover:text-[#FFC928] text-[14px] leading-snug block transition-colors duration-200"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-[15px] text-[#FFC928] tracking-wide mb-5">
              Contact Details
            </h3>
            <ul className="space-y-4 text-[14px] text-slate-300">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex items-center justify-center w-8 h-8 rounded-full bg-[#F8B900] text-[#071B42] shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div className="flex flex-col tabular-nums">
                  {COMPANY.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="hover:text-[#FFC928] transition-colors"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex items-center justify-center w-8 h-8 rounded-full bg-[#F8B900] text-[#071B42] shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <span className="leading-snug">
                  {COMPANY.addressLine1}
                  <br />
                  {COMPANY.addressLine2}
                  <br />
                  {COMPANY.addressLine3}
                </span>
              </li>

              <li className="flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#F8B900] text-[#071B42] shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <a
                  href={COMPANY.emailHref}
                  className="hover:text-[#FFC928] transition-colors break-all"
                >
                  {COMPANY.email}
                </a>
              </li>

              <li className="flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#F8B900] text-[#071B42] shrink-0">
                  <Globe className="w-4 h-4" />
                </span>
                <span>{COMPANY.website}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-slate-300">
          <p>{COMPANY.copyright}</p>
          <p className="text-slate-300">
            {COMPANY.managingDirector} <span aria-hidden="true" className="mx-1.5 text-[#F8B900]">·</span>{' '}
            {COMPANY.managingDirectorTitle}
          </p>
        </div>
      </div>
    </footer>
  );
}
