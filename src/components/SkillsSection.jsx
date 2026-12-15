import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILL_GROUPS } from '../data/portfolioData';
import SkillIcon from './SkillIcon';

gsap.registerPlugin(ScrollTrigger);

export default function SkillsSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.skill-group', sectionRef.current).forEach((group) => {
        const tags = group.querySelectorAll('.skill-tag');
        if (!tags.length) return;

        gsap.from(tags, {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section skills-section"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="section-header reveal-up">
          <span className="section-eyebrow">CAPABILITIES</span>
          <h2 id="skills-heading" className="section-title">
            Skills<span className="accent-dot">.</span>
          </h2>
          <p className="section-desc">
            프로젝트를 설계·구현·배포하며 직접 손에 익힌 기술 스택입니다.
          </p>
        </div>

        <div className="skills-groups">
          {SKILL_GROUPS.map((group) => (
            <div className="skill-group reveal-up" key={group.category}>
              <h3 className="skill-category">{group.category}</h3>
              <ul className="skill-tags">
                {group.items.map((skill) => (
                  <li className="skill-tag" key={`${group.category}-${skill.name}`}>
                    <SkillIcon name={skill.icon} />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
