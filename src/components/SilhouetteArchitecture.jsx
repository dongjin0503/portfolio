import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const INK = '#111111';
const MUTED = '#5F5F5A';
const ACCENT = '#2F5BFF';
const ACCENT_SOFT = '#F2F5FF';
const INNER = '#FAFAF7';
const INNER_LINE = '#D5D4CE';

/* 그룹(컬럼) 박스: 제목 + 영문 보조 + 구분선 */
function Group({ x, y, w, h, title, sub }) {
  return (
    <g className="arch-node">
      <rect x={x} y={y} width={w} height={h} rx="12" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <text x={x + w / 2} y={y + 22} textAnchor="middle" className="arch-title">{title}</text>
      <text x={x + w / 2} y={y + 37} textAnchor="middle" className="arch-badge">{sub}</text>
      <line x1={x + 12} y1={y + 48} x2={x + w - 12} y2={y + 48} stroke={INNER_LINE} strokeWidth="1" />
    </g>
  );
}

/* 내부 노드: 제목 + (선택) 보조 문구 1~2줄 */
function Node({ x, y, w, h, title, subs = [], variant = 'inner', titleClass = 'arch-inner-title' }) {
  const styles = {
    inner: { fill: INNER, stroke: INNER_LINE, sw: 1.2 },
    solid: { fill: '#FFFFFF', stroke: INK, sw: 1.4 },
    white: { fill: '#FFFFFF', stroke: INNER_LINE, sw: 1.2 },
  }[variant];
  const lineGap = 15;
  const blockH = 14 + subs.length * lineGap;
  const startY = y + h / 2 - blockH / 2 + 11;

  return (
    <g className="arch-node">
      <rect x={x} y={y} width={w} height={h} rx="8" fill={styles.fill} stroke={styles.stroke} strokeWidth={styles.sw} />
      <text x={x + w / 2} y={startY} textAnchor="middle" className={titleClass}>{title}</text>
      {subs.map((s, i) => (
        <text key={s} x={x + w / 2} y={startY + lineGap * (i + 1)} textAnchor="middle" className="arch-inner-sub">
          {s}
        </text>
      ))}
    </g>
  );
}

export default function SilhouetteArchitecture() {
  const boxRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const nodes = boxRef.current.querySelectorAll('.arch-node');
      const arrows = boxRef.current.querySelectorAll('.arch-arrow');
      const dashed = boxRef.current.querySelectorAll('.arch-arrow-dash');
      const labels = boxRef.current.querySelectorAll('.arch-edge-label');

      arrows.forEach((path) => {
        const len = path.getTotalLength();
        path.style.strokeDasharray = `${len}`;
        path.style.strokeDashoffset = `${len}`;
      });
      gsap.set(arrows, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: boxRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      tl.from(nodes, {
        opacity: 0,
        y: 12,
        duration: 0.45,
        stagger: 0.03,
        ease: 'power2.out',
      });

      arrows.forEach((arrow, idx) => {
        const pos = idx === 0 ? '-=0.1' : '-=0.22';
        tl.to(arrow, { opacity: 1, duration: 0.06 }, pos);
        tl.to(arrow, { strokeDashoffset: 0, duration: 0.38, ease: 'power2.inOut' }, '<');
      });

      tl.from(dashed, { opacity: 0, duration: 0.3, stagger: 0.08 }, '-=0.2');
      tl.from(labels, { opacity: 0, duration: 0.35, stagger: 0.05 }, '-=0.3');
    }, boxRef);

    return () => ctx.revert();
  }, []);

  const marker = (id, color) => (
    <marker
      id={id}
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path
        d="M 1 1 L 9 5 L 1 9"
        fill="none"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </marker>
  );

  return (
    <div className="architecture-box" ref={boxRef}>
      <div className="architecture-header">
        <h4 className="project-block-label">SYSTEM ARCHITECTURE</h4>
        <span className="architecture-caption">Request · Data · Deploy Flow</span>
      </div>

      <div className="architecture-svg-wrap">
        <svg
          className="architecture-svg architecture-svg-lg"
          viewBox="0 0 1040 562"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Silhouette 시스템 아키텍처: 웹 브라우저가 Firebase Hosting에 배포된 React SPA를 거쳐 Nginx 리버스 프록시, GCP Compute Engine의 Spring Boot 백엔드로 요청하고, 백엔드는 MyBatis와 WebSocket(STOMP)으로 Oracle DB(AWS EC2)·GCP Cloud Storage에 데이터를 저장하며 LiveKit(SFU), Python AI 서버, SightEngine AI, Solapi, Kakao Maps API와 연동한다. GitHub Push 시 GitHub Actions가 GCP Compute Engine과 Firebase Hosting으로 자동 배포한다."
        >
          <defs>
            {marker('arrow-dark', INK)}
            {marker('arrow-accent', ACCENT)}
            {marker('arrow-muted', MUTED)}
          </defs>

          {/* ───── 1) 사용자 / 클라이언트 ───── */}
          <Group x={10} y={20} w={160} h={390} title="사용자 / 클라이언트" sub="CLIENT" />
          <Node x={22} y={80} w={136} h={56} variant="solid" titleClass="arch-title" title="웹 브라우저" subs={['PC / Mobile']} />
          <Node x={22} y={152} w={136} h={44} title="블라인드 매칭" />
          <Node x={22} y={206} w={136} h={44} title="실시간 채팅 / 라이브" />
          <Node x={22} y={260} w={136} h={44} title="이벤트 / 미니테스트" />
          <Node x={22} y={314} w={136} h={44} title="마이페이지" />

          {/* ───── 2) 프론트엔드 ───── */}
          <Group x={210} y={20} w={160} h={302} title="프론트엔드" sub="REACT SPA" />
          <Node x={222} y={80} w={136} h={50} title="React + Vite" />
          <Node x={222} y={140} w={136} h={50} title="Zustand" subs={['상태 관리']} />
          <Node x={222} y={200} w={136} h={50} title="Axios" subs={['REST API']} />
          <Node x={222} y={260} w={136} h={50} title="WebSocket" subs={['STOMP']} />
          <Node x={210} y={350} w={160} h={60} variant="solid" titleClass="arch-title" title="Firebase Hosting" subs={['정적 자원 배포']} />

          {/* ───── 3) Nginx + 백엔드 ───── */}
          <Node
            x={410}
            y={20}
            w={260}
            h={60}
            variant="solid"
            titleClass="arch-title"
            title="Nginx Reverse Proxy"
            subs={['SSL (HTTPS) · Reverse Proxy · 포트 포워딩']}
          />
          <Group x={410} y={104} w={260} h={226} title="백엔드" sub="GCP COMPUTE ENGINE" />
          <g className="arch-node">
            <rect x="420" y="160" width="240" height="160" rx="9" fill={ACCENT_SOFT} stroke={ACCENT} strokeWidth="1.3" />
            <text x="540" y="180" textAnchor="middle" className="arch-inner-title arch-accent">Spring Boot (Java 21)</text>
            <text x="540" y="310" textAnchor="middle" className="arch-inner-sub">REST API &amp; WebSocket</text>
          </g>
          <Node x={430} y={190} w={106} h={32} variant="white" title="회원 / 인증 (JWT)" />
          <Node x={544} y={190} w={106} h={32} variant="white" title="블라인드 매칭" />
          <Node x={430} y={228} w={106} h={32} variant="white" title="채팅 / 라이브" />
          <Node x={544} y={228} w={106} h={32} variant="white" title="이벤트 / 출석" />
          <Node x={430} y={266} w={106} h={32} variant="white" title="금칙어 필터" />
          <Node x={544} y={266} w={106} h={32} variant="white" title="관리자" />
          <Node x={410} y={350} w={124} h={60} variant="solid" titleClass="arch-title" title="MyBatis" subs={['SQL Mapper']} />
          <Node x={546} y={350} w={124} h={60} variant="solid" titleClass="arch-title" title="WebSocket" subs={['STOMP']} />

          {/* ───── 4) 데이터 저장소 ───── */}
          <Group x={706} y={20} w={150} h={390} title="데이터 저장소" sub="STORAGE" />
          <Node
            x={718}
            y={84}
            w={126}
            h={130}
            variant="solid"
            titleClass="arch-title"
            title="Oracle DB"
            subs={['AWS EC2 · 메인 DB', '회원 · 매칭 · 게시판 · 출석']}
          />
          <Node
            x={718}
            y={234}
            w={126}
            h={130}
            variant="solid"
            titleClass="arch-title"
            title="Cloud Storage"
            subs={['GCP (GCS)', '이미지 / 파일 저장', '프로필 · 사진 검사']}
          />

          {/* ───── 5) 외부 서비스 / API ───── */}
          <Group x={892} y={20} w={138} h={390} title="외부 서비스 / API" sub="EXTERNAL" />
          <Node x={904} y={80} w={114} h={54} title="LiveKit (SFU)" subs={['라이브 방송 미디어']} />
          <Node x={904} y={144} w={114} h={54} title="Python AI 서버" subs={['GCP · 매칭 / AI']} />
          <Node x={904} y={208} w={114} h={54} title="SightEngine AI" subs={['AI 이미지 검열']} />
          <Node x={904} y={272} w={114} h={54} title="Solapi API" subs={['SMS 본인인증']} />
          <Node x={904} y={336} w={114} h={54} title="Kakao Maps API" subs={['위치 / 주변 추천']} />

          {/* ───── 하단: 범례 ───── */}
          <g className="arch-node">
            <rect x="10" y="440" width="180" height="112" rx="10" fill="#FFFFFF" stroke={INNER_LINE} strokeWidth="1.2" />
            <text x="24" y="462" className="arch-badge">LEGEND</text>
            <line x1="24" y1="481" x2="52" y2="481" stroke={INK} strokeWidth="1.6" markerEnd="url(#arrow-dark)" />
            <text x="62" y="485" className="arch-edge-label">사용자 요청 (HTTPS/WSS)</text>
            <line x1="24" y1="499" x2="52" y2="499" stroke={ACCENT} strokeWidth="1.6" markerEnd="url(#arrow-accent)" />
            <text x="62" y="503" className="arch-edge-label">데이터 저장 / 조회</text>
            <line x1="24" y1="517" x2="52" y2="517" stroke={MUTED} strokeWidth="1.6" markerEnd="url(#arrow-muted)" />
            <text x="62" y="521" className="arch-edge-label">외부 API 연동</text>
            <line x1="24" y1="535" x2="52" y2="535" stroke={MUTED} strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#arrow-muted)" />
            <text x="62" y="539" className="arch-edge-label">배포 / 자동화</text>
          </g>

          {/* ───── 하단: CI/CD ───── */}
          <g className="arch-node">
            <rect x="210" y="440" width="820" height="112" rx="12" fill="#FFFFFF" stroke={INNER_LINE} strokeWidth="1.3" strokeDasharray="6 4" />
            <text x="620" y="462" textAnchor="middle" className="arch-badge">INFRA · CI/CD 자동 배포</text>
          </g>
          <Node x={226} y={476} w={170} h={60} variant="solid" titleClass="arch-title" title="GitHub Push" />
          <Node x={432} y={476} w={170} h={60} variant="solid" titleClass="arch-title" title="GitHub Actions" subs={['빌드 · 테스트 · 배포 자동화']} />
          <Node x={638} y={476} w={170} h={60} variant="solid" titleClass="arch-title" title="GCP Compute Engine" subs={['SSH 배포 (JAR 실행)']} />
          <Node x={844} y={476} w={170} h={60} variant="solid" titleClass="arch-title" title="Firebase Hosting" subs={['프론트엔드 배포']} />

          {/* ───── 화살표: 사용자 요청 흐름 ───── */}
          <path className="arch-arrow" d="M176 228 L204 228" stroke={INK} strokeWidth="1.6" markerStart="url(#arrow-dark)" markerEnd="url(#arrow-dark)" />
          <text x="190" y="206" textAnchor="middle" className="arch-edge-label">HTTPS</text>
          <text x="190" y="219" textAnchor="middle" className="arch-edge-label">/ WSS</text>

          <path className="arch-arrow" d="M370 170 L390 170 L390 50 L404 50" stroke={INK} strokeWidth="1.6" markerEnd="url(#arrow-dark)" />
          <path className="arch-arrow" d="M290 322 L290 344" stroke={INK} strokeWidth="1.6" markerEnd="url(#arrow-dark)" />
          <path className="arch-arrow" d="M540 80 L540 98" stroke={INK} strokeWidth="1.6" markerEnd="url(#arrow-dark)" />

          <path className="arch-arrow" d="M472 330 L472 350" stroke={INK} strokeWidth="1.4" />
          <path className="arch-arrow" d="M608 330 L608 350" stroke={INK} strokeWidth="1.4" />

          {/* ───── 화살표: 데이터 저장 / 조회 ───── */}
          <path className="arch-arrow" d="M670 200 L684 200 L684 149 L712 149" stroke={ACCENT} strokeWidth="1.6" markerEnd="url(#arrow-accent)" />
          <path className="arch-arrow" d="M670 280 L692 280 L692 299 L712 299" stroke={ACCENT} strokeWidth="1.6" markerEnd="url(#arrow-accent)" />

          {/* ───── 화살표: 외부 API 연동 ───── */}
          <path className="arch-arrow" d="M856 235 L898 235" stroke={MUTED} strokeWidth="1.6" markerEnd="url(#arrow-muted)" />
          <path className="arch-arrow" d="M874 235 L874 107 L898 107" stroke={MUTED} strokeWidth="1.6" markerEnd="url(#arrow-muted)" />
          <path className="arch-arrow" d="M874 171 L898 171" stroke={MUTED} strokeWidth="1.6" markerEnd="url(#arrow-muted)" />
          <path className="arch-arrow" d="M874 235 L874 299 L898 299" stroke={MUTED} strokeWidth="1.6" markerEnd="url(#arrow-muted)" />
          <path className="arch-arrow" d="M874 299 L874 363 L898 363" stroke={MUTED} strokeWidth="1.6" markerEnd="url(#arrow-muted)" />

          {/* ───── 화살표: 배포 / 자동화 (점선) ───── */}
          <path className="arch-arrow-dash" d="M396 506 L426 506" stroke={MUTED} strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#arrow-muted)" />
          <path className="arch-arrow-dash" d="M602 506 L632 506" stroke={MUTED} strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#arrow-muted)" />
          <path className="arch-arrow-dash" d="M808 506 L838 506" stroke={MUTED} strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#arrow-muted)" />
        </svg>
      </div>
    </div>
  );
}
