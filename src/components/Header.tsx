import { ArrowUpRight } from 'lucide-react';
import type { PortfolioRoute } from '../data/portfolioData';
import { Socials } from './Socials';

interface HeaderProps {
  onNavigate: (route: PortfolioRoute) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-30 h-16 sm:h-20 flex items-center bg-[#131424]/75 backdrop-blur-md border-b border-white/[0.06]">
      <div className="mx-auto w-full max-w-[1220px] px-6 sm:px-10 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F13024] rounded"
        >
          Samuel <span className="font-normal text-white/80">Hindeso</span>
          <span className="text-[#F13024]">.</span>
        </button>

        {/* Zone 2: Social links */}
        <div className="hidden sm:flex items-center">
          <Socials />
        </div>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#F13024] hover:bg-[#d9261b] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span>Hire Me</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
