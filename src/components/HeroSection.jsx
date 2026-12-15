import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMAGES, PROFILE, TYPING_WORDS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function prepareDrawPath(path) {
  const length = path.getTotalLength();
  path.style.strokeDasharray = `${length}`;
  path.style.strokeDashoffset = `${length}`;
  return length;
}

export default function HeroSection() {
  const sectionRef = useRef(null);
  const arrowCurveRef = useRef(null);
  const arrowHeadRef = useRef(null);
  const heroVideoRef = useRef(null);

  // 모션 감소 설정 사용자는 영상 자동재생을 멈추고 포스터만 표시
  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.removeAttribute('autoplay');
      video.pause();
    }
  }, []);
  const [typedText, setTypedText] = useState(TYPING_WORDS[0]);

  // 손글씨 키워드 타이핑 루프
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setTypedText(TYPING_WORDS[0]);
      return;
    }

    let wordIndex = 0;
    let charIndex = TYPING_WORDS[0].length;
    let isDeleting = true;
    let timerId = null;

    const tick = () => {
      const current = TYPING_WORDS[wordIndex];

      if (isDeleting) {
        charIndex -= 1;
        setTypedText(current.slice(0, charIndex));

        if (charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % TYPING_WORDS.length;
          timerId = window.setTimeout(tick, 320);
          return;
        }
        timerId = window.setTimeout(tick, 55);
      } else {
        charIndex += 1;
        setTypedText(current.slice(0, charIndex));

        if (charIndex === current.length) {
          isDeleting = true;
          timerId = window.setTimeout(tick, 1700);
          return;
        }
        timerId = window.setTimeout(tick, 95);
      }
    };

    timerId = window.setTimeout(tick, 1600);
    return () => {
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);

  // GSAP Hero 초기 등장 + SVG 화살표 드로잉 + 패럴랙스
  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const heroCurve = arrowCurveRef.current;
      const heroHead = arrowHeadRef.current;
      if (heroCurve) prepareDrawPath(heroCurve);
      if (heroHead) prepareDrawPath(heroHead);

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-meta', { opacity: 0, y: 12, duration: 0.65 })
        .from('.hero-main-frame', { opacity: 0, y: 26, duration: 0.85 }, '-=0.35')
        .from('.hero-display', { opacity: 0, y: 24, duration: 0.85 }, '-=0.6')
        .from('.hero-sub-frame', { opacity: 0, y: 30, duration: 0.85, stagger: 0.14 }, '-=0.55')
        .from('.hero-handwriting', { opacity: 0, y: 16, duration: 0.6 }, '-=0.45');

      if (heroCurve && heroHead) {
        tl.to(heroCurve, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, '-=0.4').to(
          heroHead,
          { strokeDashoffset: 0, duration: 0.35, ease: 'power2.out' },
          '-=0.15'
        );
      }

      gsap.utils.toArray('.parallax-item', sectionRef.current).forEach((item) => {
        const speed = parseFloat(item.dataset.speed || '0.1');
        gsap.to(item, {
          y: () => speed * 260,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleExploreClick = (e) => {
    const targetEl = document.getElementById('about');
    if (!targetEl) return;
    e.preventDefault();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const offset = window.innerWidth <= 900 ? 68 : 12;
    const top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section id="home" ref={sectionRef} className="section hero-section" aria-label="홈">
      <div className="container hero-container">
        <div className="hero-meta">
          <span className="meta-label">PORTFOLIO / 2026</span>
          <span className="meta-label">
            SEO HYUNSU ({PROFILE.birthYear})
          </span>
        </div>

        <div className="hero-stage">
          {/* 메인 영상 + 손글씨 SVG 곡선 화살표 + 타이핑 키워드 */}
          <div className="hero-photo-main parallax-item" data-speed="-0.12">
            <div className="hero-main-frame">
              <div className="image-frame hero-main-media">
                <video
                  ref={heroVideoRef}
                  className="hero-video"
                  src={IMAGES.heroVideo}
                  poster={IMAGES.heroVideoPoster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="졸업식에서 친구들과 학사모를 하늘로 던지는 영상"
                />
              </div>
            </div>

            <svg
              className="hero-arrow-svg"
              viewBox="0 0 170 110"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                ref={arrowCurveRef}
                className="draw-path hero-arrow-curve"
                d="M156 24 C 118 10, 68 32, 20 84"
                stroke="#2F5BFF"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                ref={arrowHeadRef}
                className="draw-path hero-arrow-head"
                d="M24 66 L18 86 L38 84"
                stroke="#2F5BFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="hero-handwriting" aria-live="polite">
              <span className="typing-text">{typedText}</span>
              <span className="typing-caret" aria-hidden="true" />
            </div>
          </div>

          {/* 우측 큰 타이포 + 폴라로이드 보조 사진 */}
          <div className="hero-right-column">
            <h1 className="hero-display display-kinetic" data-direction="right">
              Hyunsu<span className="accent-dot">.</span>
            </h1>

            <div className="hero-photo-sub parallax-item" data-speed="0.16">
              <figure className="hero-sub-frame hero-sub-primary">
                <div className="image-frame hero-sub-media">
                  {/* [수정] public/images/hero-sub.jpg 를 본인 이미지로 교체하세요 (권장 비율 4:3) */}
                  <img
                    src={IMAGES.heroSub}
                    alt="바다가 보이는 인피니티 풀에 나란히 앉아 있는 친구들의 뒷모습"
                    loading="lazy"
                  />
                </div>
                <figcaption className="hero-sub-caption">with friends</figcaption>
              </figure>

              <figure className="hero-sub-frame hero-sub-secondary">
                <div className="image-frame hero-sub-media">
                  <img
                    src={IMAGES.heroSub2}
                    alt="노트북으로 개발 작업에 집중하고 있는 모습"
                    loading="lazy"
                  />
                </div>
                <figcaption className="hero-sub-caption">coding days</figcaption>
              </figure>
            </div>
          </div>
        </div>

        <div className="hero-bottom reveal-up">
          <p className="hero-tagline">
            {PROFILE.heroTaglinePrefix}
            <strong>{PROFILE.heroTaglineName}</strong>
            {PROFILE.heroTaglineSuffix}
          </p>
          <a href="#about" className="scroll-cue" onClick={handleExploreClick}>
            <span>Scroll to explore</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
