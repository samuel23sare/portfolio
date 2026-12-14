import { ArrowRight } from 'lucide-react';

interface ProjectsBtnProps {
  onClick: () => void;
}

export function ProjectsBtn({ onClick }: ProjectsBtnProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Explore Samuel Hindeso projects"
      className="group relative w-[148px] h-[148px] flex items-center justify-center rounded-full border border-white/15 bg-[#1b1736]/60 hover:border-[#F13024]/70 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F13024]"
    >
      <svg
        viewBox="0 0 140 140"
        className="w-[132px] h-[132px] animate-spin-slow text-white/80"
        aria-hidden="true"
      >
        <defs>
          <path
            id="projectsCirclePath"
            d="M 70, 70 m -52, 0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="10.2"
          fontWeight="600"
          letterSpacing="3.1"
          className="font-display uppercase"
        >
          <textPath href="#projectsCirclePath">
            MY PROJECTS · FULL-STACK · AI & SECURITY ·
          </textPath>
        </text>
      </svg>

      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex items-center justify-center w-12 h-12 rounded-full bg-[#F13024]/15 border border-[#F13024]/40 group-hover:bg-[#F13024] group-hover:border-[#F13024] transition-colors duration-200">
          <ArrowRight className="w-5 h-5 text-white transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </span>
    </button>
  );
}
