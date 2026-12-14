import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../../data/portfolioData';
import { fadeIn } from '../../variants';

interface ServicesViewProps {
  onInquireService: (subject: string) => void;
}

export function ServicesView({ onInquireService }: ServicesViewProps) {
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = 3;
  const maxStart = Math.max(0, SERVICES.length - visibleCount);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  const displayedServices = SERVICES.slice(startIndex, startIndex + visibleCount);

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-24 xl:pt-28 xl:pb-16 xl:pr-20">
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 sm:px-10">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-center">
          {/* Left Column Intro */}
          <motion.div
            variants={fadeIn('up', 0.1)}
            initial="hidden"
            animate="show"
            className="xl:col-span-4 text-center xl:text-left"
          >
            <p className="text-xs font-medium tracking-wide text-[#F13024] mb-3">
              Capabilities & Focus
            </p>
            <h2 className="h2 text-white mb-5">
              My <span className="text-[#F13024]">Services</span>.
            </h2>
            <p className="text-[15px] leading-relaxed text-white/75 max-w-[44ch] mx-auto xl:mx-0 mb-8">
              From modern full-stack web applications and applied AI workflows to
              cybersecurity audits and hardened cloud architectures, every build
              balances speed with defensive rigor.
            </p>

            {/* Carousel Controls */}
            <div className="flex items-center justify-center xl:justify-start gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous services"
                className="w-10 h-10 flex items-center justify-center rounded-lg border border-white/15 bg-[#1b1736] hover:border-[#F13024] text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F13024]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next services"
                className="w-10 h-10 flex items-center justify-center rounded-lg border border-white/15 bg-[#1b1736] hover:border-[#F13024] text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F13024]"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="ml-2 font-mono text-xs text-white/60 tabular-nums">
                {startIndex + 1}–{Math.min(startIndex + visibleCount, SERVICES.length)} /{' '}
                {SERVICES.length}
              </span>
            </div>
          </motion.div>

          {/* Right Column Interactive Service Cards */}
          <motion.div
            variants={fadeIn('left', 0.18)}
            initial="hidden"
            animate="show"
            className="xl:col-span-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {displayedServices.map((service) => (
                <article
                  key={service.index}
                  className="group flex flex-col justify-between bg-[#1b1736]/80 hover:bg-[#231e46] border border-white/10 hover:border-[#F13024]/50 rounded-2xl p-6 transition-colors duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="font-mono text-sm font-semibold text-[#F13024] tabular-nums">
                        {service.index}.
                      </span>
                      <span className="text-xs text-white/55">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-white mb-3">
                      {service.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-white/70 mb-5">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-col gap-4">
                    <p className="text-xs text-white/60 leading-relaxed">
                      {service.deliverables.join(' · ')}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        onInquireService(`Inquiry: ${service.title}`)
                      }
                      className="inline-flex items-center justify-between w-full text-xs font-medium text-white group-hover:text-[#F13024] transition-colors cursor-pointer py-1"
                    >
                      <span>Discuss this service</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Slide Indicator Bar */}
            <div className="flex items-center justify-center xl:justify-start gap-2 mt-6">
              {Array.from({ length: maxStart + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Show service group ${idx + 1}`}
                  onClick={() => setStartIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    startIndex === idx
                      ? 'w-7 bg-[#F13024]'
                      : 'w-2.5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
