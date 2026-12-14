import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { PortfolioRoute } from '../../data/portfolioData';
import { ABOUT_COUNTERS, ABOUT_TABS, PROFILE } from '../../data/portfolioData';
import { fadeIn } from '../../variants';
import { Avatar } from '../Avatar';

interface AboutViewProps {
  onNavigate: (route: PortfolioRoute) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  const [activeTabId, setActiveTabId] = useState<string>(ABOUT_TABS[0].id);
  const currentTab =
    ABOUT_TABS.find((tab) => tab.id === activeTabId) ?? ABOUT_TABS[0];

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-24 xl:pt-28 xl:pb-16 xl:pr-20">
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 sm:px-10">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-12 items-start">
          {/* Left Column: Narrative + Metrics */}
          <motion.div
            variants={fadeIn('right', 0.1)}
            initial="hidden"
            animate="show"
            className="xl:col-span-5 flex flex-col justify-center"
          >
            <div className="flex items-center gap-4 mb-5">
              <Avatar className="w-16 h-16 rounded-xl shrink-0" />
              <div>
                <p className="text-xs font-medium text-[#F13024] tracking-wide">
                  {PROFILE.university}
                </p>
                <p className="text-sm text-white/75">
                  {PROFILE.department} · {PROFILE.academicYear}
                </p>
              </div>
            </div>

            <h2 className="h2 text-white mb-5">
              Building resilient software with{' '}
              <span className="text-[#F13024]">security</span> at the core.
            </h2>

            <p className="text-[15px] leading-relaxed text-white/75 max-w-[54ch] mb-8">
              As a 3rd-year Information Technology student at Haramaya University, my
              work sits at the intersection of Full-Stack Development, Artificial
              Intelligence Engineering, and Cybersecurity. I pair hands-on Linux and
              networking fundamentals with cloud security and AI guardrail design.
            </p>

            {/* Tabular KPI Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-2 gap-6 py-6 border-y border-white/10 mb-7">
              {ABOUT_COUNTERS.map((counter) => (
                <div key={counter.label}>
                  <div className="font-display text-3xl font-bold text-[#F13024] font-mono tabular-nums">
                    {counter.value}
                    <span className="text-white text-xl font-semibold">
                      {counter.suffix}
                    </span>
                  </div>
                  <p className="text-xs text-white/70 mt-1 leading-snug">
                    {counter.label}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#F13024] transition-colors cursor-pointer"
              >
                <span>Explore applied projects</span>
                <ArrowRight className="w-4 h-4 text-[#F13024]" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: Interactive Knowledge & Skills Tabs */}
          <motion.div
            variants={fadeIn('left', 0.16)}
            initial="hidden"
            animate="show"
            className="xl:col-span-7 bg-[#1b1736]/75 border border-white/10 rounded-2xl p-6 sm:p-8"
          >
            {/* Interactive Tab Bar */}
            <div
              role="tablist"
              aria-label="About Samuel Hindeso categories"
              className="flex flex-wrap items-center gap-2 pb-5 mb-6 border-b border-white/10"
            >
              {ABOUT_TABS.map((tab) => {
                const isSelected = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F13024] ${
                      isSelected
                        ? 'bg-[#F13024] text-white'
                        : 'bg-white/[0.05] text-white/70 hover:text-white hover:bg-white/[0.1]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active Tab Content */}
            <div className="space-y-6">
              {currentTab.items.map((item, idx) => (
                <div
                  key={item.title}
                  className={
                    idx < currentTab.items.length - 1
                      ? 'pb-6 border-b border-white/[0.08]'
                      : ''
                  }
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    {item.meta && (
                      <span className="font-mono text-xs text-[#F13024]">
                        {item.meta}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-white/65 mb-2.5">
                    {item.subtitle}
                  </p>
                  <ul className="space-y-1.5 text-sm text-white/80">
                    {item.highlights.map((line) => (
                      <li key={line} className="leading-relaxed">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
