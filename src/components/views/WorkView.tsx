import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Layers, Terminal } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../../data/portfolioData';
import { PROJECTS } from '../../data/portfolioData';
import { fadeIn } from '../../variants';
import { ProjectModal } from '../ProjectModal';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'AI Engineering',
  'Cybersecurity',
  'Cloud Security',
];

function FallbackVisual({ project }: { project: ProjectItem }) {
  return (
    <div className="w-full h-full flex flex-col justify-between p-5 bg-gradient-to-br from-[#211c42] via-[#17152e] to-[#131424]">
      <div className="flex items-center justify-between text-xs font-mono text-white/60">
        <span>{project.category}</span>
        <span>{project.year}</span>
      </div>
      <div className="flex items-center justify-center my-auto">
        {project.visualVariant === 'terminal' ? (
          <div className="w-full max-w-[230px] rounded-lg border border-white/10 bg-[#131424]/90 p-3 font-mono text-[11px] text-white/75 space-y-1">
            <div className="flex items-center gap-2 text-[#F13024]">
              <Terminal className="w-3.5 h-3.5" />
              <span>audit --verify-csp</span>
            </div>
            <div>PKCE + HttpOnly: OK</div>
            <div>Replay Guard: Active</div>
          </div>
        ) : (
          <div className="w-full max-w-[230px] rounded-lg border border-white/10 bg-[#131424]/90 p-3 font-mono text-[11px] text-white/75 space-y-1">
            <div className="flex items-center gap-2 text-[#F13024]">
              <Layers className="w-3.5 h-3.5" />
              <span>RAG Citation Pipeline</span>
            </div>
            <div>Hybrid Dense + BM25</div>
            <div>Grounded Docs: 1,200+</div>
          </div>
        )}
      </div>
    </div>
  );
}

export function WorkView() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-24 xl:pt-28 xl:pb-16 xl:pr-20">
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 sm:px-10">
        {/* Header & Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <motion.div
            variants={fadeIn('up', 0.08)}
            initial="hidden"
            animate="show"
          >
            <p className="text-xs font-medium tracking-wide text-[#F13024] mb-2">
              Selected Engineering & Security Builds
            </p>
            <h2 className="h2 text-white">
              My <span className="text-[#F13024]">Work</span>.
            </h2>
          </motion.div>

          {/* Interactive Filter Controls */}
          <motion.div
            variants={fadeIn('up', 0.14)}
            initial="hidden"
            animate="show"
            role="group"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#1b1736] border border-white/10 rounded-xl"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F13024] ${
                    active
                      ? 'bg-[#F13024] text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Interactive Project Grid */}
        <motion.div
          variants={fadeIn('up', 0.2)}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveProject(project)}
              className="group text-left flex flex-col overflow-hidden rounded-2xl border border-white/10 hover:border-[#F13024]/60 bg-[#1b1736]/85 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F13024]"
            >
              {/* 4:3 Visual Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#131424] border-b border-white/10">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <FallbackVisual project={project} />
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#131424]/85 via-transparent to-transparent opacity-80"
                />

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                  <span className="font-medium">
                    {project.category} ·{' '}
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#F13024] font-medium opacity-90 group-hover:translate-x-0.5 transition-transform">
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Project Copy */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-white group-hover:text-[#F13024] transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed line-clamp-2 mb-4">
                    {project.summary}
                  </p>
                </div>
                <p className="font-mono text-xs text-white/55 truncate">
                  {project.techStack.slice(0, 4).join(' · ')}
                </p>
              </div>
            </button>
          ))}
        </motion.div>
      </div>

      {/* Modal Detail View */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
