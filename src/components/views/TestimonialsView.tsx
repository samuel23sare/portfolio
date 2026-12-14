import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/portfolioData';
import { fadeIn } from '../../variants';

export function TestimonialsView() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev <= 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev >= TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-24 xl:pt-28 xl:pb-16 xl:pr-20">
      <div className="relative z-10 mx-auto w-full max-w-[1000px] px-6 sm:px-10 text-center">
        <motion.div
          variants={fadeIn('up', 0.08)}
          initial="hidden"
          animate="show"
          className="mb-10"
        >
          <p className="text-xs font-medium tracking-wide text-[#F13024] mb-3">
            Academic & Engineering Endorsements
          </p>
          <h2 className="h2 text-white">
            What collaborators <span className="text-[#F13024]">say</span>.
          </h2>
        </motion.div>

        <motion.div
          variants={fadeIn('up', 0.16)}
          initial="hidden"
          animate="show"
          className="relative bg-[#1b1736]/80 border border-white/10 rounded-2xl p-8 sm:p-12"
        >
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10 text-left">
            {/* Attribution Column */}
            <div className="md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left pb-6 md:pb-0 md:pr-8 border-b md:border-b-0 md:border-r border-white/10 shrink-0">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#F13024]/30 to-[#3b2d71] border border-white/15 flex items-center justify-center font-display text-xl font-bold text-white mb-4">
                {current.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <h3 className="font-display text-lg font-semibold text-white">
                {current.name}
              </h3>
              <p className="text-xs text-[#F13024] mt-1 font-medium">
                {current.role}
              </p>
              <p className="text-xs text-white/60 mt-0.5">
                {current.organization}
              </p>
            </div>

            {/* Quote Column */}
            <div className="md:w-2/3">
              <Quote className="w-8 h-8 text-[#F13024]/60 mb-4" />
              <p className="text-base sm:text-lg leading-relaxed text-white/85 mb-5">
                {current.quote}
              </p>
              <p className="text-xs text-white/55">
                Collaboration · {current.context}
              </p>
            </div>
          </div>

          {/* Slider Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`View testimonial from ${item.name}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    activeIndex === idx
                      ? 'w-7 bg-[#F13024]'
                      : 'w-2.5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-10 h-10 flex items-center justify-center rounded-lg border border-white/15 bg-[#131424]/70 hover:border-[#F13024] text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-10 h-10 flex items-center justify-center rounded-lg border border-white/15 bg-[#131424]/70 hover:border-[#F13024] text-white transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
