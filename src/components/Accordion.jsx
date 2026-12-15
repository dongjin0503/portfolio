import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Accordion({ id, title, countLabel, className = '', children }) {
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef(null);
  const firstRender = useRef(true);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    if (firstRender.current) {
      firstRender.current = false;
      panel.hidden = true;
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.killTweensOf(panel);

    if (isOpen) {
      panel.hidden = false;
      if (prefersReducedMotion) {
        panel.style.height = 'auto';
        panel.style.opacity = '1';
        ScrollTrigger.refresh();
      } else {
        const fullHeight = panel.scrollHeight;
        gsap.fromTo(
          panel,
          { height: 0, opacity: 0 },
          {
            height: fullHeight,
            opacity: 1,
            duration: 0.45,
            ease: 'power3.out',
            onComplete: () => {
              panel.style.height = 'auto';
              ScrollTrigger.refresh();
            },
          }
        );
      }
    } else if (prefersReducedMotion) {
      panel.hidden = true;
      ScrollTrigger.refresh();
    } else {
      gsap.to(panel, {
        height: 0,
        opacity: 0,
        duration: 0.36,
        ease: 'power2.inOut',
        onComplete: () => {
          panel.hidden = true;
          panel.style.height = '';
          panel.style.opacity = '';
          ScrollTrigger.refresh();
        },
      });
    }
  }, [isOpen]);

  return (
    <div className={`accordion${className ? ` ${className}` : ''}`}>
      <button
        type="button"
        className="accordion-trigger"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="accordion-title">{title}</span>
        {countLabel && <span className="accordion-count">{countLabel}</span>}
        <span className="accordion-icon" aria-hidden="true">
          +
        </span>
      </button>

      <div className="accordion-panel" id={id} ref={panelRef} hidden>
        <div className="accordion-content">{children}</div>
      </div>
    </div>
  );
}
