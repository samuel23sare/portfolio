import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { PortfolioRoute } from '../../data/portfolioData';
import { PROFILE } from '../../data/portfolioData';
import { fadeIn } from '../../variants';
import { Avatar } from '../Avatar';
import { ParticlesContainer } from '../ParticlesContainer';
import { ProjectsBtn } from '../ProjectsBtn';

interface HomeViewProps {
  onNavigate: (route: PortfolioRoute) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-24 xl:pt-24 xl:pb-12 xl:pr-20 overflow-hidden">
      {/* Interactive particle network behind hero */}
      <div className="absolute inset-0 z-0">
        <ParticlesContainer />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typography & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
            <motion.p
              variants={fadeIn('down', 0.08)}
              initial="hidden"
              animate="show"
              className="text-xs sm:text-sm font-medium tracking-wide text-white/70 mb-4"
            >
              <span>{PROFILE.university}</span>
              <span aria-hidden="true" className="mx-2 text-[#F13024]">
                ·
              </span>
              <span>{PROFILE.department}</span>
              <span aria-hidden="true" className="mx-2 text-[#F13024]">
                ·
              </span>
              <span>{PROFILE.academicYear}</span>
            </motion.p>

            <motion.h1
              variants={fadeIn('down', 0.14)}
              initial="hidden"
              animate="show"
              className="h1 text-white mb-6 max-w-2xl mx-auto lg:mx-0"
            >
              {PROFILE.headlineLead}{' '}
              <span className="text-[#F13024]">{PROFILE.headlineAccent}</span>
            </motion.h1>

            <motion.p
              variants={fadeIn('down', 0.2)}
              initial="hidden"
              animate="show"
              className="text-base sm:text-[17px] leading-relaxed text-white/75 max-w-[60ch] mx-auto lg:mx-0 mb-8"
            >
              {PROFILE.intro}
            </motion.p>

            <motion.div
              variants={fadeIn('up', 0.26)}
              initial="hidden"
              animate="show"
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 sm:gap-8"
            >
              <ProjectsBtn onClick={() => onNavigate('work')} />

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 rounded-lg transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F13024]"
                >
                  <span>About & Skills</span>
                  <ArrowRight className="w-4 h-4 text-[#F13024]" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white/85 hover:text-white transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F13024] rounded-lg"
                >
                  <span className="underline underline-offset-4 decoration-[#F13024]">
                    Get in Touch
                  </span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Samuel Hindeso Portrait */}
          <motion.div
            variants={fadeIn('left', 0.22)}
            initial="hidden"
            animate="show"
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[380px] lg:max-w-none lg:h-[470px] aspect-[4/5] lg:aspect-auto">
              {/* Subtle radial glow behind photo */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_center,rgba(241,48,36,0.22),rgba(75,55,146,0.18)_55%,transparent_75%)] blur-xl pointer-events-none"
              />
              <Avatar className="w-full h-full relative z-10" />
              <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between text-xs text-white/90 bg-[#131424]/80 backdrop-blur-md border border-white/10 rounded-lg px-4 py-2.5">
                <span className="font-display font-semibold">{PROFILE.name}</span>
                <span className="text-white/65">Haramaya · IT</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width Specialization Strip below Hero Split */}
        <motion.div
          variants={fadeIn('up', 0.34)}
          initial="hidden"
          animate="show"
          className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center lg:justify-between gap-x-6 gap-y-2 text-xs sm:text-sm text-white/65"
        >
          {PROFILE.specializations.map((item, idx) => (
            <div key={item} className="flex items-center gap-6">
              <span className="text-white/80 font-medium">{item}</span>
              {idx < PROFILE.specializations.length - 1 && (
                <span aria-hidden="true" className="hidden sm:inline text-[#F13024]">
                  ·
                </span>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
