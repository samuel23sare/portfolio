import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface AvatarProps {
  className?: string;
}

export function Avatar({ className = '' }: AvatarProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/15 bg-[#1b1736] shadow-2xl ${className}`}
    >
      {!failed ? (
        <img
          src={PROFILE.photoUrl}
          alt="Samuel Hindeso portrait"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1b1736] via-[#241f46] to-[#131424] p-6 text-center">
          <ShieldCheck className="w-10 h-10 text-[#F13024]" />
          <span className="font-display text-lg font-semibold text-white">
            {PROFILE.name}
          </span>
        </div>
      )}

      {/* Subtle indigo bottom & rim gradient so portrait blends into deep indigo canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131424] via-transparent to-[#131424]/25"
      />
    </div>
  );
}
