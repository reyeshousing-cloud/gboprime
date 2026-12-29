import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, CheckCircle2, ArrowRight, Info } from 'lucide-react';
import { SafeImage } from './SafeImage';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#071B42]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-md shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 text-[#071B42] hover:bg-[#F8B900] transition-colors shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#071B42]">
          <SafeImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0A2455] mb-2">
            <span className="uppercase tracking-wider text-[#B88600]">{project.category}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-slate-500">{project.notice}</span>
          </div>

          <h3
            id="project-modal-title"
            className="font-display font-bold text-2xl sm:text-3xl text-[#071B42]"
          >
            {project.title}
          </h3>

          <p className="mt-3 text-slate-600 text-[15px] leading-relaxed">{project.summary}</p>

          <div className="mt-6 p-4 bg-[#F5F6F8] rounded-sm flex items-start gap-3">
            <Info className="w-5 h-5 text-[#0A2455] shrink-0 mt-0.5" />
            <p className="text-[13px] text-slate-600 leading-relaxed">
              This visual entry is an illustrative portfolio placeholder demonstrating GBO Prime
              Construction&apos;s service categories until official completed project photography
              and documentation are supplied.
            </p>
          </div>

          <div className="mt-6">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#071B42] mb-3">
              Representative Scope of Works
            </h4>
            <ul className="space-y-2.5">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#F8B900] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-slate-500 font-medium">{project.scope}</span>
            <Link
              to={`/contact?intent=quote&service=${encodeURIComponent(project.category)}`}
              onClick={onClose}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#F8B900] hover:bg-[#FFC928] text-[#071B42] font-display font-bold text-xs tracking-wide uppercase rounded-sm transition-colors whitespace-nowrap"
            >
              <span>Discuss a Similar Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
