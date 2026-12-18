import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HISTORY_ITEMS, EXTRA_EXPERIENCE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function HistorySection() {
  const timelineRef = useRef(null);
  const progressRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timelineEl = timelineRef.current;
    if (!timelineEl) return;

    const items = timelineEl.querySelectorAll('.history-item');

    if (prefersReducedMotion) {
      items.forEach((item) => item.classList.add('is-reached'));
      return;
    }

    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineEl,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: true,
          },
        });
      }

      items.forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 76%',
          onEnter: () => item.classList.add('is-reached'),
          onLeaveBack: () => item.classList.remove('is-reached'),
        });
      });
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="history" className="section history-section" aria-labelledby="history-heading">
      <div className="container">
        <div className="giant-heading-wrap">
          <span className="section-eyebrow">ROADMAP</span>
          <h2 id="history-heading" className="giant-display display-kinetic" data-direction="right">
            History<span className="accent-dot">.</span>
          </h2>
        </div>

        <div className="timeline-wrapper" ref={timelineRef}>
          <div className="timeline-track" aria-hidden="true">
            <div className="timeline-progress" ref={progressRef} />
          </div>

          <ol className="history-list">
            {HISTORY_ITEMS.map((item) => (
              <li className="history-item" key={`${item.period}-${item.title}`}>
                <span className="history-dot" aria-hidden="true" />
                <div className="history-item-main">
                  <span className="history-category">{item.category}</span>
                  <h3 className="history-title">{item.title}</h3>
                  <p className="history-org">{item.org}</p>
                </div>
                <time className="history-period">{item.period}</time>
              </li>
            ))}
          </ol>
        </div>

        <div className="extra-experience" aria-labelledby="extra-experience-heading">
          <div className="extra-experience-head">
            <span className="extra-experience-eyebrow">BEYOND MAJOR</span>
            <h3 id="extra-experience-heading" className="extra-experience-title">전공 외 이력사항</h3>
          </div>
          <ul className="extra-experience-list">
            {EXTRA_EXPERIENCE.map((item) => (
              <li className="extra-experience-item" key={`${item.period}-${item.title}`}>
                <div className="extra-experience-main">
                  <span className="extra-experience-name">
                    {item.title}
                    {item.detail && <span className="extra-experience-detail"> ({item.detail})</span>}
                  </span>
                  <span className="extra-experience-role">{item.role}</span>
                </div>
                <time className="extra-experience-period">{item.period}</time>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
