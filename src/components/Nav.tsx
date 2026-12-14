import type { LucideIcon } from 'lucide-react';
import {
  BriefcaseBusiness,
  Home,
  Mail,
  MessageSquareQuote,
  UserRound,
  Wrench,
} from 'lucide-react';
import type { PortfolioRoute } from '../data/portfolioData';

export interface NavItem {
  id: PortfolioRoute;
  label: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: UserRound },
  { id: 'services', label: 'Services', icon: Wrench },
  { id: 'work', label: 'Work', icon: BriefcaseBusiness },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { id: 'contact', label: 'Contact', icon: Mail },
];

interface NavProps {
  activeRoute: PortfolioRoute;
  onNavigate: (route: PortfolioRoute) => void;
}

export function Nav({ activeRoute, onNavigate }: NavProps) {
  return (
    <nav
      aria-label="Primary portfolio navigation"
      className="fixed bottom-0 xl:bottom-auto xl:top-0 xl:right-[2%] z-40 flex flex-col items-center xl:justify-center w-full xl:w-16 xl:h-screen pointer-events-none"
    >
      <div className="pointer-events-auto flex w-full xl:w-auto items-center justify-around xl:flex-col xl:justify-center gap-y-6 px-4 sm:px-8 xl:px-0 h-14 xl:h-auto xl:py-6 bg-[#1b1736]/90 xl:bg-white/[0.08] backdrop-blur-md border-t border-white/10 xl:border xl:border-white/15 xl:rounded-full shadow-2xl">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeRoute === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              className={`group relative flex items-center justify-center min-w-[40px] min-h-[40px] rounded-full transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F13024] ${
                isActive
                  ? 'text-[#F13024]'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              {/* Desktop Tooltip */}
              <div
                role="tooltip"
                className="pointer-events-none hidden xl:flex items-center absolute pr-14 right-0 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150"
              >
                <div className="relative flex items-center bg-white text-[#131424] px-2.5 py-1 rounded text-xs font-semibold tracking-wide whitespace-nowrap shadow-lg">
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="border-solid border-l-white border-l-[6px] border-y-transparent border-y-[5px] border-r-0 absolute -right-1.5"
                  />
                </div>
              </div>

              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.8} />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
