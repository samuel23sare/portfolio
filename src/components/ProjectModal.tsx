import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, ShieldAlert, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0b0b16]/85 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#1b1736] border border-white/15 rounded-2xl shadow-2xl"
      >
        {/* Top Close Control */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-lg bg-[#131424]/85 hover:bg-[#F13024] text-white border border-white/15 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Visual Header */}
        <div className="relative h-52 sm:h-64 w-full overflow-hidden bg-[#131424] border-b border-white/10">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1b1736] via-[#241f46] to-[#131424] p-8">
              <div className="text-center">
                <p className="font-mono text-xs text-[#F13024] mb-2">
                  {project.category} · {project.year}
                </p>
                <p className="font-display text-2xl font-bold text-white">
                  {project.title}
                </p>
              </div>
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1b1736] via-[#1b1736]/35 to-transparent"
          />
          <div className="absolute bottom-5 left-6 right-16">
            <p className="text-xs font-medium text-white/80 mb-1">
              <span>{project.category}</span>
              <span aria-hidden="true" className="mx-2 text-[#F13024]">
                ·
              </span>
              <span>{project.role}</span>
              <span aria-hidden="true" className="mx-2 text-[#F13024]">
                ·
              </span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-white"
            >
              {project.title}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-[15px] leading-relaxed text-white/85">
            {project.summary}
          </p>

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/10">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="font-mono text-lg sm:text-xl font-semibold text-[#F13024] tabular-nums">
                  {metric.value}
                </div>
                <div className="text-xs text-white/65 mt-0.5">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-display text-sm font-semibold text-white mb-2">
                System Architecture
              </h4>
              <p className="text-sm leading-relaxed text-white/75">
                {project.architecture}
              </p>
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold text-white mb-2 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#F13024]" />
                <span>Security & Reliability Focus</span>
              </h4>
              <p className="text-sm leading-relaxed text-white/75">
                {project.securityHighlight}
              </p>
            </div>
          </div>

          {/* Tech Stack (Zero-Pill Unboxed Metadata) */}
          <div className="pt-2">
            <h4 className="text-xs font-medium text-white/55 mb-1.5">
              Technologies Used
            </h4>
            <p className="font-mono text-xs sm:text-sm text-white/85">
              {project.techStack.join(' · ')}
            </p>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/10">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 rounded-lg transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Source Code</span>
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#F13024] hover:bg-[#d9261b] rounded-lg transition-colors"
            >
              <span>Inspect Case Study</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
