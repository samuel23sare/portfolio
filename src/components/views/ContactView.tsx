import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import {
  createContactMailtoUrl,
  validateContactForm,
} from '../../lib/contact';
import { fadeIn } from '../../variants';

interface ContactViewProps {
  initialSubject?: string;
}

export function ContactView({ initialSubject = '' }: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [emailAppOpened, setEmailAppOpened] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (initialSubject) {
      setSubject(initialSubject);
    }
  }, [initialSubject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm({
      name,
      email,
      subject,
      message,
    });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    window.location.href = createContactMailtoUrl(PROFILE.email, {
      name,
      email,
      subject,
      message,
    });
    setEmailAppOpened(true);
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-24 xl:pt-28 xl:pb-16 xl:pr-20">
      <div className="relative z-10 mx-auto w-full max-w-[1100px] px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Details */}
          <motion.div
            variants={fadeIn('right', 0.1)}
            initial="hidden"
            animate="show"
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <p className="text-xs font-medium tracking-wide text-[#F13024] mb-3">
                Get in Touch
              </p>
              <h2 className="h2 text-white mb-4">
                Let&apos;s <span className="text-[#F13024]">connect</span>.
              </h2>
              <p className="text-[15px] leading-relaxed text-white/75">
                Open to internships, collaborative software builds, AI engineering
                prototypes, and security research opportunities.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10 text-sm">
              <div className="flex items-center justify-between gap-3 bg-[#1b1736]/80 border border-white/10 rounded-xl px-4 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#F13024] shrink-0" />
                  <span className="text-white/85 truncate">{PROFILE.email}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-white/80 hover:text-white bg-white/[0.06] hover:bg-white/[0.12] rounded-md transition-colors cursor-pointer shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 px-4 py-2 text-white/70">
                <MapPin className="w-4 h-4 text-[#F13024] shrink-0" />
                <span>
                  {PROFILE.university} · {PROFILE.location}
                </span>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Validated Form */}
          <motion.div
            variants={fadeIn('left', 0.16)}
            initial="hidden"
            animate="show"
            className="lg:col-span-7 bg-[#1b1736]/80 border border-white/10 rounded-2xl p-6 sm:p-8"
          >
            {emailAppOpened && (
              <p
                role="status"
                className="mb-6 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3.5 text-sm text-emerald-200"
              >
                Your email app should open with this message addressed to{' '}
                {PROFILE.email}. Press Send in your email app to deliver it.
              </p>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input"
                  />
                  {errors.name && (
                    <p className="text-xs text-[#F13024] mt-1.5">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#F13024] mt-1.5">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="sr-only">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="input"
                />
                {errors.subject && (
                  <p className="text-xs text-[#F13024] mt-1.5">{errors.subject}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  placeholder="Tell me about your project, role, or security collaboration..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="textarea"
                />
                {errors.message && (
                  <p className="text-xs text-[#F13024] mt-1.5">{errors.message}</p>
                )}
              </div>

              <div className="pt-2 flex items-center justify-between gap-4">
                <span className="text-xs text-white/50">
                  Opens your email app to send
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#F13024] hover:bg-[#d9261b] disabled:opacity-60 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Continue to email</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
