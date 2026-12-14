export function TopLeftImg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] opacity-60"
    >
      <div className="w-full h-full bg-[radial-gradient(circle_at_top_left,rgba(241,48,36,0.28),rgba(75,55,146,0.16)_45%,transparent_72%)]" />
    </div>
  );
}

export function Circles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed -right-24 -bottom-24 z-0 w-[320px] h-[320px] opacity-40"
    >
      <svg viewBox="0 0 320 320" className="w-full h-full">
        <circle
          cx="180"
          cy="180"
          r="130"
          fill="none"
          stroke="rgba(241, 48, 36, 0.35)"
          strokeWidth="1"
        />
        <circle
          cx="180"
          cy="180"
          r="95"
          fill="none"
          stroke="rgba(255, 255, 255, 0.14)"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <circle
          cx="180"
          cy="180"
          r="60"
          fill="none"
          stroke="rgba(241, 48, 36, 0.25)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export function Bulb() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed -left-24 -bottom-16 z-0 w-[260px] h-[260px] opacity-45"
    >
      <div className="w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(241,48,36,0.24),rgba(59,45,113,0.18)_50%,transparent_74%)]" />
    </div>
  );
}
