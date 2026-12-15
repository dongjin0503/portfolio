import React, { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(false);

  // 모바일 드로어 오픈 시 스크롤 잠금 + ESC 닫기
  useEffect(() => {
    document.body.classList.toggle('nav-open', drawerOpen);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('nav-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  // IntersectionObserver로 현재 보고 있는 섹션 활성화
  useEffect(() => {
    const sections = document.querySelectorAll('main > .section[id]');
    if (!('IntersectionObserver' in window) || !sections.length) return;

    const visibilityMap = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMap.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
          setActiveSection('contact');
          return;
        }

        let bestId = null;
        let bestRatio = 0;
        visibilityMap.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId) setActiveSection(bestId);
      },
      {
        rootMargin: '-18% 0px -38% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleAnchorClick = (e, sectionId) => {
    const targetEl = document.getElementById(sectionId);
    if (!targetEl) return;

    e.preventDefault();
    setDrawerOpen(false);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth <= 900;
    const offset = isMobile ? 68 : 12;
    const top = targetEl.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      {/* 모바일·태블릿 상단 헤더 */}
      <header className="mobile-header">
        <a href="#home" className="mobile-logo" onClick={(e) => handleAnchorClick(e, 'home')}>
          {PROFILE.brand}
        </a>
        <button
          type="button"
          className="hamburger-btn"
          aria-label={drawerOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={drawerOpen}
          aria-controls="sidebar"
          onClick={() => setDrawerOpen((prev) => !prev)}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </header>

      {/* 모바일 사이드바 배경 딤 */}
      <div
        className={`sidebar-backdrop${drawerOpen ? ' is-open' : ''}`}
        aria-hidden="true"
        onClick={() => setDrawerOpen(false)}
      />

      {/* 왼쪽 고정 사이드바 */}
      <aside className={`sidebar${drawerOpen ? ' is-open' : ''}`} id="sidebar" aria-label="주 내비게이션">
        <div className="sidebar-inner">
          <div className="sidebar-top">
            <a href="#home" className="sidebar-logo" onClick={(e) => handleAnchorClick(e, 'home')}>
              {PROFILE.brand}
            </a>
            <p className="sidebar-role">
              {PROFILE.roleLines[0]}
              <br />
              {PROFILE.roleLines[1]}
            </p>
          </div>

          <nav className="sidebar-nav" aria-label="섹션 이동">
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`nav-link${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={(e) => handleAnchorClick(e, item.id)}
                    >
                      <span className="nav-indicator" aria-hidden="true" />
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* [수정] src/data/portfolioData.js 의 githubUrl을 교체하세요 */}
          <div className="sidebar-footer">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sidebar-social"
              aria-label="GitHub 프로필"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0.5C5.37 0.5 0 5.87 0 12.5c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.73.083-.73 1.205.085 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.762-1.605-2.665-.305-5.467-1.332-5.467-5.93 0-1.31.468-2.38 1.235-3.22-.123-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.652.241 2.873.118 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.807 5.624-5.479 5.92.43.372.823 1.102.823 2.222 0 1.606-.014 2.898-.014 3.293 0 .32.216.694.825.576C20.565 22.295 24 17.798 24 12.5 24 5.87 18.627.5 12 .5z" />
              </svg>
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sidebar-github-url"
            >
              {PROFILE.githubUrl.replace(/^https?:\/\//, '')}
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
