import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMAGES, PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);
  const photoFrameRef = useRef(null);
  const circlePathRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const frame = photoFrameRef.current;
      const circle = circlePathRef.current;

      if (circle) {
        const length = circle.getTotalLength();
        circle.style.strokeDasharray = `${length}`;
        circle.style.strokeDashoffset = `${length}`;
      }

      if (frame) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        });

        tl.fromTo(
          frame,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, ease: 'power3.out' }
        );

        if (circle) {
          tl.to(circle, { strokeDashoffset: 0, duration: 1.15, ease: 'power2.inOut' }, '-=0.35');
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section about-section"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="about-grid">
          {/* 왼쪽: 프로필 사진 + clip-path reveal + 손글씨 동그라미 SVG */}
          <div className="about-media">
            <div className="about-photo-wrap">
              <div className="image-frame about-reveal-frame" ref={photoFrameRef}>
                {/* [수정] public/images/about-profile.jpg 를 본인 사진으로 교체하세요 (권장 비율 3:4) */}
                <img
                  src={IMAGES.aboutProfile}
                  alt="서현수 개발자 프로필 사진"
                  loading="lazy"
                />
              </div>

              <svg
                className="about-circle-svg"
                viewBox="0 0 420 500"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  ref={circlePathRef}
                  className="draw-path about-circle-path"
                  d="M222 44 C 102 36, 26 146, 36 274 C 46 392, 146 462, 256 446 C 358 432, 404 334, 386 210 C 370 98, 280 34, 178 62 C 122 78, 86 112, 68 152"
                  stroke="#2F5BFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <p className="about-photo-caption handwritten-ko">{PROFILE.aboutCaption}</p>
          </div>

          {/* 오른쪽: ABOUT ME 라벨 + (2001) + 소개 + 기본 정보 */}
          <div className="about-content">
            <div className="about-header-row reveal-up">
              <span className="section-eyebrow" id="about-heading">
                ABOUT ME
              </span>
              <span className="about-year">({PROFILE.birthYear})</span>
            </div>

            <div className="about-copy reveal-up">
              <p className="about-lead">
                {PROFILE.aboutLead[0]}
                <br />
                {PROFILE.aboutLead[1]}
              </p>
              <p className="about-body">{PROFILE.aboutBody}</p>
            </div>

            <dl className="about-facts reveal-up">
              {PROFILE.aboutFacts.map((fact) => (
                <div className="fact-row" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
