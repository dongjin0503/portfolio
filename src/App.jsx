import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import CustomCursor from './components/CustomCursor';
import Sidebar from './components/Sidebar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import HistorySection from './components/HistorySection';
import VisionSection from './components/VisionSection';
import ContactSection from './components/ContactSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const appRef = useRef(null);

  // 모든 섹션 공통 스크롤 등장(.reveal-up) & 큰 타이포 키네틱(.display-kinetic)
  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal-up', appRef.current).forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.display-kinetic', appRef.current).forEach((heading) => {
        const dir = heading.dataset.direction === 'left' ? -1 : 1;
        gsap.fromTo(
          heading,
          { x: dir * -18, scale: 0.97 },
          {
            x: dir * 18,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: heading,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, appRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={appRef}>
      <CustomCursor />
      <Sidebar />
      <main className="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <HistorySection />
        <VisionSection />
        <ContactSection />
      </main>
    </div>
  );
}
