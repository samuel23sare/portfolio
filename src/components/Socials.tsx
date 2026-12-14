import { Github, Linkedin, Terminal, Twitter } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const ICON_MAP: Record<string, typeof Github> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  X: Twitter,
  Telegram: Terminal,
};

export function Socials() {
  return (
    <div className="flex items-center gap-4">
      {PROFILE.socials.map((social) => {
        const Icon = ICON_MAP[social.name] ?? Terminal;
        return (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            title={social.name}
            className="text-white/75 hover:text-[#F13024] transition-colors duration-200 p-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F13024] rounded"
          >
            <Icon className="w-[18px] h-[18px]" strokeWidth={1.9} />
          </a>
        );
      })}
    </div>
  );
}
