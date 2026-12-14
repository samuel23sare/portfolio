/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Bulb, Circles, TopLeftImg } from './components/Decoratives';
import { Header } from './components/Header';
import { Nav } from './components/Nav';
import { Transition } from './components/Transition';
import { AboutView } from './components/views/AboutView';
import { ContactView } from './components/views/ContactView';
import { HomeView } from './components/views/HomeView';
import { ServicesView } from './components/views/ServicesView';
import { TestimonialsView } from './components/views/TestimonialsView';
import { WorkView } from './components/views/WorkView';
import type { PortfolioRoute } from './data/portfolioData';

const VALID_ROUTES: PortfolioRoute[] = [
  'home',
  'about',
  'services',
  'work',
  'testimonials',
  'contact',
];

function getInitialRoute(): PortfolioRoute {
  const hash = window.location.hash.replace('#', '') as PortfolioRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PortfolioRoute>(getInitialRoute);
  const [prefilledSubject, setPrefilledSubject] = useState('');

  useEffect(() => {
    const onHashChange = () => {
      setActiveRoute(getInitialRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (route: PortfolioRoute) => {
    if (route === activeRoute) return;
    window.location.hash = route === 'home' ? '' : `#${route}`;
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceInquiry = (subject: string) => {
    setPrefilledSubject(subject);
    handleNavigate('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-hidden bg-[#131424] text-white">
        {/* Background Atmospheric Accents */}
        <TopLeftImg />
        <Circles />
        <Bulb />

        {/* Fixed Top Header & Right-Side Icon Dock */}
        <Header onNavigate={handleNavigate} />
        <Nav activeRoute={activeRoute} onNavigate={handleNavigate} />

        {/* Animated Full-Screen Route Views with Staggered Wipe Transition */}
        <AnimatePresence mode="wait">
          <motion.main key={activeRoute} className="relative z-10 min-h-screen">
            <Transition />
            {activeRoute === 'home' && <HomeView onNavigate={handleNavigate} />}
            {activeRoute === 'about' && <AboutView onNavigate={handleNavigate} />}
            {activeRoute === 'services' && (
              <ServicesView onInquireService={handleServiceInquiry} />
            )}
            {activeRoute === 'work' && <WorkView />}
            {activeRoute === 'testimonials' && <TestimonialsView />}
            {activeRoute === 'contact' && (
              <ContactView initialSubject={prefilledSubject} />
            )}
          </motion.main>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
