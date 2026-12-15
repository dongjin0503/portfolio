import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VISION_CARDS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function VisionSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { scale: 0.94, opacity: 0.6 },
          {
            scale: 1.06,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      gsap.utils.toArray('.vision-card', sectionRef.current).forEach((card) => {
        gsap.from(card, {
          y: 56,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="vision"
      ref={sectionRef}
      className="section vision-section"
      aria-labelledby="vision-heading"
    >
      <div className="vision-sticky-stage">
        <div className="vision-bg-sticky">
          <div className="container">
            <span className="section-eyebrow vision-eyebrow">CORE VALUES</span>
            <h2 id="vision-heading" ref={titleRef} className="vision-giant-title">
              Vision<span className="accent-dot">.</span>
            </h2>
          </div>
        </div>

        <div className="container vision-cards-container">
          {VISION_CARDS.map((card) => (
            <article className={`vision-card ${card.className}`} key={card.num}>
              <div className="vision-card-header">
                <span className="vision-num">{card.num}</span>
                <span className="vision-tag handwritten-en">{card.tagEn}</span>
              </div>
              <h3 className="vision-keyword">{card.keyword}</h3>
              <p className="vision-desc">
                {card.lines[0]}
                <br />
                {card.lines[1]}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
