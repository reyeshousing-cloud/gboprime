import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  ExternalLink,
  MessageCircle,
  Copy,
  Check,
  AlertCircle,
  Send,
  Info,
} from 'lucide-react';
import { COMPANY, SERVICES, IMAGES } from '../data/company';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
};

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [preparedInquiry, setPreparedInquiry] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const requestedService = searchParams.get('service');
    if (requestedService) {
      const matched = SERVICES.find(
        (s) => s.title.toLowerCase() === requestedService.toLowerCase()
      );
      setForm((prev) => ({
        ...prev,
        service: matched ? matched.title : requestedService,
      }));
    }
  }, [searchParams]);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (!form.phone.trim() || phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.service.trim()) {
      nextErrors.service = 'Please select a service category.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message = 'Please share brief project details (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedInquiry(null);
      return;
    }

    const summaryText = [
      `Project Inquiry — ${COMPANY.name}`,
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Service: ${form.service}`,
      '',
      'Project Details:',
      form.message.trim(),
    ].join('\n');

    setPreparedInquiry({
      ...form,
      summaryText,
      mailtoHref: `mailto:${COMPANY.email}?subject=${encodeURIComponent(
        `Project Inquiry: ${form.service} — ${form.name.trim()}`
      )}&body=${encodeURIComponent(summaryText)}`,
      whatsappHref: `${COMPANY.whatsappUrl}?text=${encodeURIComponent(summaryText)}`,
    });
    setErrors({});
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedInquiry) return;
    try {
      await navigator.clipboard.writeText(preparedInquiry.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setPreparedInquiry(null);
    setErrors({});
    setCopied(false);
  };

  return (
    <div>
      <PageHeader
        breadcrumb="Contact Us"
        title="Let's Discuss Your Next Project"
        subtitle="Connect with GBO Prime Construction in Karu Site, Abuja to discuss building construction, civil engineering, road works, drainage, or property development."
        image={IMAGES.drainageStormwater}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Contact Information Panel */}
            <Reveal className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-[#B88600] font-display font-bold text-sm tracking-wider uppercase mb-2">
                  Direct Channels
                </p>
                <h2 className="font-display font-bold text-3xl text-[#071B42]">
                  Reach Our Abuja Office
                </h2>
                <p className="mt-3 text-slate-600 text-[15px] leading-relaxed">
                  Call, email, message us on WhatsApp, or visit our office in Karu Site, Abuja.
                </p>
              </div>

              <div className="bg-[#071B42] text-white p-7 sm:p-8 rounded-md space-y-6 border-b-4 border-[#F8B900]">
                <div className="flex items-start gap-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#F8B900] text-[#071B42] shrink-0">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#FFC928] font-semibold mb-1">
                      Phone Numbers
                    </p>
                    <div className="flex flex-col space-y-1 text-[16px] font-semibold tabular-nums">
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
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#F8B900] text-[#071B42] shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#FFC928] font-semibold mb-1">
                      Email Address
                    </p>
                    <a
                      href={COMPANY.emailHref}
                      className="text-[15px] font-medium hover:text-[#FFC928] transition-colors break-all"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#F8B900] text-[#071B42] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#FFC928] font-semibold mb-1">
                      Office Address
                    </p>
                    <p className="text-[15px] text-slate-200 leading-relaxed">
                      {COMPANY.addressLine1}
                      <br />
                      {COMPANY.addressLine2}
                      <br />
                      {COMPANY.addressLine3}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#F8B900] text-[#071B42] shrink-0">
                    <Globe className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#FFC928] font-semibold mb-1">
                      Website &amp; Registration
                    </p>
                    <p className="text-[15px] text-slate-200">{COMPANY.website}</p>
                    <p className="text-xs text-[#FFC928] font-display font-bold mt-1 tabular-nums">
                      {COMPANY.rcNumber}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full px-6 py-3.5 bg-[#F8B900] hover:bg-[#FFC928] text-[#071B42] font-display font-bold text-sm tracking-wide uppercase rounded-sm transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Message Directly on WhatsApp</span>
              </a>
            </Reveal>

            {/* Right Inquiry Form */}
            <Reveal delay={80} className="lg:col-span-7">
              <div className="bg-[#F5F6F8] p-7 sm:p-10 rounded-md border border-slate-200">
                <h2 className="font-display font-bold text-2xl text-[#071B42] mb-2">
                  Project Inquiry Form
                </h2>
                <p className="text-slate-600 text-[14.5px] leading-relaxed mb-7">
                  Complete the fields below to validate and prepare your inquiry for our team.
                </p>

                {preparedInquiry ? (
                  <div className="space-y-6">
                    <div className="p-5 bg-white border border-[#F8B900] rounded-sm">
                      <div className="flex items-start gap-3">
                        <Info className="w-5 h-5 text-[#071B42] shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-display font-bold text-lg text-[#071B42]">
                            Inquiry Draft Prepared
                          </h3>
                          <p className="mt-1.5 text-[14px] text-slate-600 leading-relaxed">
                            No automated email server is connected to this website yet, so your
                            message has <strong>not</strong> been transmitted automatically. Please
                            send your validated inquiry directly using one of the options below:
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-sm border border-slate-200 text-[13.5px] text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
                      {preparedInquiry.summaryText}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={preparedInquiry.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 bg-[#F8B900] hover:bg-[#FFC928] text-[#071B42] font-display font-bold text-xs tracking-wide uppercase rounded-sm transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send via WhatsApp</span>
                      </a>

                      <a
                        href={preparedInquiry.mailtoHref}
                        className="inline-flex items-center gap-2 px-5 py-3 bg-[#071B42] hover:bg-[#0A2455] text-white font-display font-bold text-xs tracking-wide uppercase rounded-sm transition-colors"
                      >
                        <Mail className="w-4 h-4 text-[#F8B900]" />
                        <span>Open in Email App</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-slate-50 text-[#071B42] border border-slate-300 font-display font-bold text-xs tracking-wide uppercase rounded-sm transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-700" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>Copy Summary</span>
                          </>
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-sm font-semibold text-[#0A2455] hover:text-[#B88600] underline underline-offset-4"
                    >
                      Prepare another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[13px] font-display font-bold text-[#071B42] mb-1.5"
                        >
                          Full Name <span className="text-[#B88600]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className={`w-full px-4 py-3 bg-white rounded-sm border text-[15px] text-[#071B42] placeholder:text-slate-400 transition-colors ${
                            errors.name
                              ? 'border-red-600 focus:outline-red-600'
                              : 'border-slate-300 focus:border-[#071B42]'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-[13px] font-display font-bold text-[#071B42] mb-1.5"
                        >
                          Phone Number <span className="text-[#B88600]">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="e.g. 0703 000 0000"
                          className={`w-full px-4 py-3 bg-white rounded-sm border text-[15px] text-[#071B42] placeholder:text-slate-400 transition-colors tabular-nums ${
                            errors.phone
                              ? 'border-red-600 focus:outline-red-600'
                              : 'border-slate-300 focus:border-[#071B42]'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[13px] font-display font-bold text-[#071B42] mb-1.5"
                        >
                          Email Address <span className="text-[#B88600]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className={`w-full px-4 py-3 bg-white rounded-sm border text-[15px] text-[#071B42] placeholder:text-slate-400 transition-colors ${
                            errors.email
                              ? 'border-red-600 focus:outline-red-600'
                              : 'border-slate-300 focus:border-[#071B42]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block text-[13px] font-display font-bold text-[#071B42] mb-1.5"
                        >
                          Service Required <span className="text-[#B88600]">*</span>
                        </label>
                        <select
                          id="contact-service"
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 bg-white rounded-sm border text-[15px] text-[#071B42] transition-colors ${
                            errors.service
                              ? 'border-red-600 focus:outline-red-600'
                              : 'border-slate-300 focus:border-[#071B42]'
                          }`}
                        >
                          <option value="">Select a service...</option>
                          {SERVICES.map((service) => (
                            <option key={service.id} value={service.title}>
                              {service.title}
                            </option>
                          ))}
                          <option value="General Inquiry">General Inquiry</option>
                        </select>
                        {errors.service && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.service}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[13px] font-display font-bold text-[#071B42] mb-1.5"
                      >
                        Project Details / Message <span className="text-[#B88600]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Describe your project location, scope, timeline, or specific questions..."
                        className={`w-full px-4 py-3 bg-white rounded-sm border text-[15px] text-[#071B42] placeholder:text-slate-400 transition-colors resize-y ${
                          errors.message
                            ? 'border-red-600 focus:outline-red-600'
                            : 'border-slate-300 focus:border-[#071B42]'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#071B42] hover:bg-[#0A2455] text-white font-display font-bold text-sm tracking-wide uppercase rounded-sm border-b-[3px] border-[#F8B900] transition-colors w-full sm:w-auto"
                    >
                      <Send className="w-4 h-4 text-[#F8B900]" />
                      <span>Submit Inquiry</span>
                    </button>

                    <p className="text-xs text-slate-500 leading-relaxed pt-1">
                      Note: Submitting validates your details and prepares a ready-to-send inquiry
                      for WhatsApp or your email app.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>

          {/* Abuja Location Reference Card (No Invented Coordinates) */}
          <Reveal className="mt-16">
            <div className="bg-[#071B42] text-white rounded-md overflow-hidden border border-slate-200 grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
                <p className="text-[#FFC928] font-display font-bold text-xs tracking-wider uppercase mb-2">
                  Office Location
                </p>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                  Karu Site, Abuja, Nigeria
                </h3>
                <p className="mt-3 text-slate-200 text-[16px] leading-relaxed">
                  {COMPANY.fullAddress}
                </p>
                <p className="mt-3 text-slate-300 text-[13.5px] leading-relaxed">
                  Exact map pin coordinates are not hardcoded here to ensure accuracy. Use the link
                  below to search and navigate directly in Google Maps.
                </p>
                <div className="mt-6">
                  <a
                    href={COMPANY.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#F8B900] hover:bg-[#FFC928] text-[#071B42] font-display font-bold text-xs tracking-wide uppercase rounded-sm transition-colors"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Open Address in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#0A2455] p-8 flex flex-col items-center justify-center text-center border-t lg:border-t-0 lg:border-l border-[#F8B900]/30">
                <div className="w-20 h-20 rounded-full bg-[#F8B900]/15 border-2 border-[#F8B900] flex items-center justify-center mb-4">
                  <MapPin className="w-9 h-9 text-[#F8B900]" />
                </div>
                <p className="font-display font-bold text-lg text-white">
                  {COMPANY.name}
                </p>
                <p className="text-sm text-slate-300 mt-1">
                  Off Ibiira Road, Karu Site, Abuja
                </p>
                <span className="mt-4 text-xs font-display font-bold text-[#FFC928] tabular-nums">
                  {COMPANY.rcNumber}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
