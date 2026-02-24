import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Sparkles, FileText, User } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Scene2DeepProfiling: React.FC = () => {
  const { t } = useTranslation();
  
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Elements
  const headerTextRef = useRef<HTMLDivElement>(null);
  const searchBarRef = useRef<HTMLDivElement>(null);
  const typeTextRef = useRef<HTMLSpanElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const splitBgLeftRef = useRef<HTMLDivElement>(null);
  const splitBgRightRef = useRef<HTMLDivElement>(null);
  const splitLeftRef = useRef<HTMLDivElement>(null);
  const splitRightRef = useRef<HTMLDivElement>(null);
  const waterfallRef = useRef<HTMLDivElement>(null);
  const aiCoreRef = useRef<HTMLDivElement>(null);
  const laserLinesRef = useRef<SVGSVGElement>(null);
  const laserGreenRef = useRef<SVGPathElement>(null);
  const laserRedRef = useRef<SVGPathElement>(null);
  const warnTextRef = useRef<SVGTextElement>(null);
  const finalCardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=400%", // 4개의 서브씬을 소화하기 위한 400vh 분량 스크롤
        scrub: 1,      // 스크롤과 동기화 (1초 보간 딜레이)
        pin: true,     // 화면 고정
      }
    });

    // === 장표 2-A: 촉매제 투입 ===
    // 오토 타이핑 애니메이션 (clip-path 나 width로 텍스트 등장)
    tl.fromTo(typeTextRef.current, 
      { width: 0 },
      { width: '100%', duration: 1, ease: 'none' }
    )
    // 버튼 눌림 물리 모션
    .to(btnRef.current, { scale: 0.95, duration: 0.1, backgroundColor: '#444444' })
    .to(btnRef.current, { scale: 1, duration: 0.1, backgroundColor: '#111111' })

    // === 장표 2-B: 데이터 분해 (스플릿 뷰 & 폭포수) ===
    // 텍스트와 검색창이 깨지면서 사라짐
    .to([headerTextRef.current, searchBarRef.current], { scale: 1.2, opacity: 0, filter: 'blur(10px)', duration: 0.6 }, "+=0.2")
    
    // 배경이 반반 나뉨 (왼쪽 회색, 오른쪽 다크)
    .fromTo(splitBgLeftRef.current, { xPercent: -100 }, { xPercent: 0, duration: 0.8, ease: 'power2.out' }, "<")
    .fromTo(splitBgRightRef.current, { xPercent: 100 }, { xPercent: 0, duration: 0.8, ease: 'power2.out' }, "<")

    // 좌우 타이틀 & 폭포수 등장
    .fromTo([splitLeftRef.current, splitRightRef.current], 
      { opacity: 0, x: (i) => i === 0 ? -50 : 50 }, 
      { opacity: 1, x: 0, duration: 0.8 }, "-=0.2"
    )
    // 폭포수 페이크 이동 (위에서 아래로 스쳐감)
    .fromTo(waterfallRef.current, 
      { yPercent: -30, opacity: 0 }, 
      { yPercent: 30, opacity: 1, duration: 2, ease: "none" }, "<"
    )

    // === 장표 2-C: 교차 검증 ===
    // 폭포수가 멈추며 AI 코어가 가운데 등장
    .to(aiCoreRef.current, { scale: 1, opacity: 1, rotate: 360, duration: 0.8 }, "+=0.3")
    // SVG 레이저 라인 드로잉 (녹색: 성공, 적색: 실패)
    .to(laserGreenRef.current, { strokeDashoffset: 0, duration: 0.8 }, "+=0.2")
    .to(laserRedRef.current, { strokeDashoffset: 0, duration: 0.8 }, "<")
    .to(warnTextRef.current, { opacity: 1, duration: 0.3 }, "-=0.2") // 적색 선 끄트머리 경고
    
    // === 장표 2-D: 결정화 ===
    // 모든 렌더링 노드들이 블랙홀처럼 공간 중앙으로 수렴 (회전 & 역방향 스케일다운)
    .to([splitLeftRef.current, splitRightRef.current, waterfallRef.current, aiCoreRef.current, laserLinesRef.current], {
      scale: 0,
      opacity: 0,
      rotate: 180,
      filter: 'blur(20px)',
      duration: 1.2,
      ease: 'power3.in'
    }, "+=0.5")
    
    // 최종 프로필 카드 드롭다운 (Scene 3 프론트를 위한 세팅, 화면 정중앙 배치)
    .fromTo(finalCardRef.current, 
      { y: -300, opacity: 0, scale: 0.8, rotateX: 45 }, 
      { y: 0, opacity: 1, scale: 1, rotateX: 0, duration: 1, ease: 'elastic.out(1, 0.5)' }
    );

  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-screen bg-[#F5F5F7] text-[#111111] overflow-hidden flex items-center justify-center"
    >
      {/* 2-B Backgrounds */}
      <div className="absolute inset-0 flex">
        <div ref={splitBgLeftRef} className="w-1/2 h-full bg-[#E5E5EA] will-change-transform"></div>
        <div ref={splitBgRightRef} className="w-1/2 h-full bg-[#111111] will-change-transform"></div>
      </div>

      {/* 2-A: Header Text */}
      <div 
        ref={headerTextRef}
        className="absolute top-[20%] z-[5] text-center flex flex-col items-center gap-4 will-change-transform"
      >
        <h2 className="text-[48px] md:text-[64px] font-black tracking-tight leading-tight text-[#111111] whitespace-pre-line">
          {t('scene2.title')}
        </h2>
        <p 
          className="text-[20px] font-medium text-[#86868b] max-w-2xl"
          dangerouslySetInnerHTML={{ __html: t('scene2.subtitleHtml') }}
        >
        </p>
      </div>
      
      {/* 2-A: Search Bar */}
      <div 
        ref={searchBarRef} 
        className="absolute z-10 w-full max-w-2xl mt-32 flex items-center bg-white border border-[#E5E5E5] rounded-[32px] shadow-apple-soft p-3 px-6 text-2xl filter drop-shadow-sm will-change-transform"
      >
        <FileText className="w-8 h-8 text-[#A1A1A6] mr-4" />
        <div className="flex-1 relative h-10 overflow-hidden font-mono tracking-tight text-[#111111] flex items-center">
          <span 
            ref={typeTextRef} 
            className="absolute left-0 overflow-hidden whitespace-nowrap block border-r-[3px] border-[#111111] leading-tight pr-1"
          >
            {t('scene2.searchPlaceholder')}
          </span>
        </div>
        <button 
          ref={btnRef} 
          className="ml-4 bg-[#111111] text-white px-8 py-4 rounded-full font-bold text-sm tracking-widest uppercase transition-colors"
        >
          {t('scene2.analyzeBtn')}
        </button>
      </div>

      {/* 2-B: Waterfall Data Background (CSS DOM 가라구현) */}
      <div 
        ref={waterfallRef} 
        className="absolute inset-0 flex justify-between px-[15%] pointer-events-none will-change-transform opacity-0" 
        style={{ height: '200vh', top: '-50vh' }}
      >
        {/* Left Side: Extracted Keywords (이력서 요약) */}
        <div className="w-1/3 relative font-bold text-4xl text-[#111111]">
           <div className="absolute top-[15%] left-[10%] drop-shadow-sm">JPA Expert</div>
           <div className="absolute top-[35%] right-[10%] drop-shadow-sm">Microservices</div>
           <div className="absolute top-[55%] left-[20%] drop-shadow-sm">React & GraphQL</div>
           <div className="absolute top-[75%] left-[5%] drop-shadow-sm">AWS Architecture</div>
        </div>
        {/* Right Side: Actual Commits (다크톤 코드) */}
        <div className="w-1/3 relative font-mono text-xl text-[#00FF41]">
           <div className="absolute top-[20%] left-[10%] bg-[#222222] p-3 rounded-lg border border-[#333333] opacity-80 shadow-lg">fix: N+1 query issue</div>
           <div className="absolute top-[40%] right-[5%] bg-[#222222] p-3 rounded-lg border border-[#333333] opacity-80 shadow-lg">feat: implement saga pattern</div>
           <div className="absolute top-[60%] left-[15%] bg-[#222222] p-3 rounded-lg border border-[#333333] opacity-80 shadow-lg">refactor: Apollo store</div>
           {/* AWS 부분은 매칭되는 코드가 없음을 시사 */}
        </div>
      </div>

      {/* 2-B: Split View Titles */}
      <div className="absolute inset-0 flex justify-between pointer-events-none z-10 px-[10%] items-center">
        <div ref={splitLeftRef} className="opacity-0">
          <h2 className="text-[56px] font-black text-[#111111] tracking-[-0.04em] leading-tight drop-shadow-sm">{t('scene2.keywords.left')}<br/><span className="text-2xl text-[#86868b]">{t('scene2.keywords.leftSub')}</span></h2>
        </div>
        <div ref={splitRightRef} className="opacity-0 text-right">
          <h2 className="text-[56px] font-black text-[#F5F5F7] tracking-[-0.04em] leading-tight drop-shadow-md">{t('scene2.keywords.right')}<br/><span className="text-2xl text-[#86868b]">{t('scene2.keywords.rightSub')}</span></h2>
        </div>
      </div>

      {/* 2-C: AI Core */}
      <div 
        ref={aiCoreRef} 
        className="absolute z-20 flex flex-col items-center justify-center scale-0 opacity-0 pointer-events-none"
      >
        <div className="w-40 h-40 bg-[#111111] rounded-[40px] rotate-45 flex items-center justify-center shadow-[0_0_80px_rgba(0,0,0,0.3)] border border-[#ffffff20]">
          <Sparkles className="w-16 h-16 text-white -rotate-45" />
        </div>
        <div className="mt-8 font-bold tracking-widest text-[#444444] uppercase text-sm">Cross-Validation</div>
      </div>

      {/* 2-C: SVG Lasers spanning the central workspace */}
      {/* 뷰포트 크기에 구애받지 않고 중앙 기준선을 그리기 위해 viewBox 설정 */}
      <div className="absolute inset-0 z-15 pointer-events-none flex items-center justify-center w-full h-full pb-16">
        <svg 
          ref={laserLinesRef} 
          viewBox="0 0 1000 500" 
          className="w-[1000px] h-[500px] overflow-visible"
        >
          <defs>
            <linearGradient id="glowGreen" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#34c759" stopOpacity="0" />
              <stop offset="100%" stopColor="#34c759" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="glowRed" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ff3b30" stopOpacity="0" />
              <stop offset="100%" stopColor="#ff3b30" stopOpacity="1" />
            </linearGradient>
            <filter id="blurFilter">
               <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>

          {/* Green Laser (Success - JPA Expert -> Commit) */}
          <path 
            ref={laserGreenRef}
            d="M 100,50 Q 500,250 800,100" 
            fill="none" 
            stroke="url(#glowGreen)" 
            strokeWidth="4"
            strokeDasharray="1000"
            strokeDashoffset="1000"
          />
          {/* Green Core glow effect */}
          <path 
            d="M 100,50 Q 500,250 800,100" 
            fill="none" 
            stroke="#34c759" 
            strokeWidth="8"
            opacity="0.2"
            filter="url(#blurFilter)"
          />

          {/* Red Laser (Failed - AWS Architecture -> No Match) */}
          <path 
            ref={laserRedRef}
            d="M 50,450 Q 400,250 650,350" // Stops abruptly
            fill="none" 
            stroke="url(#glowRed)" 
            strokeWidth="4"
            strokeDasharray="1000"
            strokeDashoffset="1000"
          />
          <text 
            ref={warnTextRef} 
            x="670" y="355" 
            fill="#ff3b30" 
            fontSize="18" 
            fontWeight="bold" 
            opacity="0"
          >
            {t('scene2.lackOfEvidence')}
          </text>
        </svg>
      </div>

      {/* 2-D: Final Crystallized Card (프리미엄 글래스모피즘) */}
      <div 
        ref={finalCardRef} 
        className="absolute z-10 opacity-0 bg-white/70 backdrop-blur-3xl p-12 rounded-[48px] shadow-[0_40px_100px_rgba(0,0,0,0.1)] border border-white flex flex-col items-center min-w-[550px] will-change-transform pointer-events-none"
        style={{ perspective: '1200px' }}
      >
        <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-[#0071e3] to-[#34c759] rounded-t-[48px]"></div>
        <div className="w-24 h-24 bg-[#111111] text-white rounded-full flex items-center justify-center mb-6 shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
          <User className="w-12 h-12" />
        </div>
        <h2 className="text-4xl font-black tracking-[-0.04em] mb-1 text-[#111111]">John Doe</h2>
        <p className="text-xl font-bold text-[#86868b] mb-8">{t('scene2.role')}</p>
        
        <div className="w-full h-px bg-[#E5E5E5] mb-8"></div>
        
        <div className="flex flex-wrap gap-3 w-full justify-center">
          <span className="px-5 py-2.5 bg-[#E8F5E9] text-[#2E7D32] rounded-full font-bold text-lg border border-[#C8E6C9] flex items-center gap-2 shadow-sm">
            Node.js <span className="text-sm">95%</span>
          </span>
          <span className="px-5 py-2.5 bg-[#E3F2FD] text-[#1565C0] rounded-full font-bold text-lg border border-[#BBDEFB] flex items-center gap-2 shadow-sm">
            React <span className="text-sm">88%</span>
          </span>
          <span className="px-5 py-2.5 bg-[#FFF3E0] text-[#E65100] rounded-full font-bold text-lg border border-[#FFE0B2] flex items-center gap-2 shadow-sm">
            Docker <span className="text-sm">70%</span>
          </span>
          <span className="px-5 py-2.5 bg-[#FFEBEE] text-[#C62828] rounded-full font-bold text-lg border border-[#FFCDD2] flex items-center gap-2 shadow-sm">
            AWS Architecture <span className="text-sm">20%</span>
          </span>
        </div>
      </div>

    </section>
  );
};

export default Scene2DeepProfiling;
