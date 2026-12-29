import { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  ILLUSTRATIVE_PROJECTS,
  IMAGES,
} from '../data/company';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { ProjectModal } from '../components/ProjectModal';
import { CtaBanner } from '../components/CtaBanner';
import { Reveal } from '../components/Reveal';

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? ILLUSTRATIVE_PROJECTS
      : ILLUSTRATIVE_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div>
      <PageHeader
        breadcrumb="Projects"
        title="Turning Vision into Lasting Structures."
        subtitle="Explore our core construction and engineering categories through illustrative portfolio representations."
        image={IMAGES.heroVilla}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Transparent Portfolio Notice */}
          <div className="mb-10 p-5 bg-[#F5F6F8] border border-slate-200 rounded-md flex items-start gap-3.5 max-w-4xl">
            <Info className="w-5 h-5 text-[#0A2455] shrink-0 mt-0.5" />
            <p className="text-[14px] text-slate-600 leading-relaxed">
              <strong className="text-[#071B42]">Portfolio Disclosure:</strong> These visuals are
              clearly labeled illustrative portfolio placeholders demonstrating GBO Prime
              Construction&apos;s project categories until verified company-owned project
              photographs and case descriptions are supplied.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="flex flex-wrap items-center gap-2 mb-12 pb-6 border-b border-slate-200"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs sm:text-[13px] font-display font-semibold rounded-sm transition-colors duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-[#071B42] text-white border border-[#071B42]'
                      : 'bg-[#F5F6F8] text-[#071B42] hover:bg-[#F8B900]/20 border border-slate-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Filtered Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 45}>
                <article className="group h-full flex flex-col bg-white rounded-md overflow-hidden border border-slate-200 hover:border-[#F8B900] shadow-sm hover:shadow-xl transition-all duration-300">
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
                      <span className="text-[#B88600] uppercase tracking-wide">
                        {project.category}
                      </span>
                      <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                      <span>Placeholder</span>
                    </div>
                    <h2 className="font-display font-bold text-xl text-[#071B42] leading-snug">
                      {project.title}
                    </h2>
                    <p className="mt-3 text-slate-600 text-[14.5px] leading-relaxed flex-1">
                      {project.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="mt-6 pt-4 border-t border-slate-100 inline-flex items-center justify-between w-full text-[13px] font-display font-bold text-[#071B42] hover:text-[#B88600] uppercase tracking-wide transition-colors"
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
