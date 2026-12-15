import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // http 환경 등 Clipboard API를 못 쓰는 경우 대비
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

export default function ContactSection() {
  const [copiedLabel, setCopiedLabel] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleCopy = async (item) => {
    try {
      await copyText(item.text);
      setCopiedLabel(item.label);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopiedLabel(null), 1800);
    } catch {
      setCopiedLabel(null);
    }
  };

  const handleBackToTop = (e) => {
    e.preventDefault();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer id="contact" className="section contact-section" aria-labelledby="contact-heading">
      <div className="container contact-container">
        <div className="contact-main">
          <div className="contact-copy reveal-up">
            <h2 id="contact-heading" className="contact-title">
              Let&apos;s Work Together<span className="accent-dot">.</span>
            </h2>
            <p className="contact-subtitle">
              {PROFILE.contactSubtitle
                .filter((line) => line && line.trim())
                .map((line, idx) => (
                  <React.Fragment key={line}>
                    {idx > 0 && <br />}
                    {line}
                  </React.Fragment>
                ))}
            </p>
          </div>

          <div className="contact-action reveal-up">
            {[
              { label: 'EMAIL', text: PROFILE.email },
              { label: 'PHONE', text: PROFILE.phone },
            ].map((item) => {
              const isCopied = copiedLabel === item.label;
              return (
                <div className="contact-item" key={item.label}>
                  <span className="contact-action-label">{item.label}</span>
                  <button
                    type="button"
                    className={`contact-phone-link contact-copy-btn${isCopied ? ' is-copied' : ''}`}
                    onClick={() => handleCopy(item)}
                    aria-label={`${item.label} ${item.text} 복사하기`}
                  >
                    <span className="contact-phone-text">{item.text}</span>
                    <span className="contact-copy-state" aria-hidden="true">
                      {isCopied && <span className="contact-copied-text">복사됨</span>}
                      <svg
                        className="contact-copy-icon"
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {isCopied ? (
                          <polyline points="20 6 9 17 4 12" />
                        ) : (
                          <>
                            <rect x="9" y="9" width="12" height="12" rx="2" />
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                          </>
                        )}
                      </svg>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="contact-bottom">
          <div className="contact-copyright">
            <p className="footer-brand">{PROFILE.brand}</p>
            <p className="sr-only" aria-live="polite">
              {copiedLabel ? `${copiedLabel} 복사됨` : ''}
            </p>
            <p className="footer-copy">Portfolio by {PROFILE.nameEn}, 2026. Always learning, always building.</p>
          </div>

          <div className="contact-links">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              GitHub ↗
            </a>
            <a href="#home" className="footer-link" onClick={handleBackToTop}>
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
