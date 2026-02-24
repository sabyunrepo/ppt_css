import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const Scene5Verdict: React.FC = () => {
  const { t } = useTranslation();
  
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const chartPathRef = useRef<SVGPolygonElement>(null);
  const chartFillRef = useRef<SVGPolygonElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const resultTextRef = useRef<HTMLDivElement>(null);
  const headerTextRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<SVGGElement>(null);
  
  const ctaSectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // 5-A, 5-B 타임라인 (상단 컨테이너 핀)
    const tlPin = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=200%", // 200vh 동안 핀
        scrub: 1,
        pin: true,
      }
    });

    // 5-A: 빈 오각형 레이더 차트 드로잉 (stroke-dashoffset 조정)
    tlPin.to(chartPathRef.current, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' })
         // 차트 내부 면적 & 꼭짓점 점 칠해짐
         .to(chartFillRef.current, { opacity: 0.2, duration: 0.5 }, "-=0.5")
         .to(dotsRef.current, { opacity: 1, duration: 0.5 }, "-=0.5")

    // 5-B: 냉혹한 판결 - "❌ NO HIRE" 배지 추락
    // Scale 4에서 1로 강하게 꽂힘
    .fromTo(badgeRef.current,
      { scale: 4, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.3, ease: 'power4.in' }, "+=0.3"
    )
    // 배지 충돌 순간 Camera Shake 효과 (전체 컨테이너 진동)
    .to(containerRef.current, { y: 15, duration: 0.05, yoyo: true, repeat: 5 })
    
    // 타격 직후 서브 텍스트 등장
    .fromTo(resultTextRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5 }
    );

    // 5-C: 가치 입증 및 탈출 (핀 해제 이후 맞물리는 일반 스크롤 인터랙션)
    const tlOut = gsap.timeline({
      scrollTrigger: {
        trigger: ctaSectionRef.current,
        start: "top bottom", // CTA 섹션이 보이기 시작할 때
        end: "center center",
        scrub: 1,
      }
    });

    // 기존 NO HIRE 배지와 차트를 서서히 페이드아웃시켜 깔끔한 퇴장 유도
    tlOut.to([containerRef.current], { opacity: 0, scale: 0.9, duration: 1 })
         // CTA 섹션 Y축 페이드인
         .fromTo(ctaSectionRef.current, 
            { y: 100, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 1 }, "<"
         );

  }, { scope: wrapperRef });

  return (
    <div ref={wrapperRef} className="relative w-full bg-[#FFFFFF]">
      
      {/* Pinned Section: 5-A & 5-B */}
      <section 
        ref={containerRef} 
        className="relative w-full h-screen flex flex-col items-center justify-between overflow-hidden z-10 bg-[#111111]"
      >
        {/* 5-A Header Text */}
        <div className="w-full h-[30%] flex flex-col items-center justify-end pb-2 md:pb-6 relative z-40 pt-16">
          <div 
            ref={headerTextRef}
            className="w-full flex flex-col items-center gap-4 text-center pointer-events-none px-4"
          >
            <h2 className="text-[36px] md:text-[56px] font-black tracking-tight leading-tight text-white drop-shadow-xl whitespace-pre-line">
              {t('scene5.title')}
            </h2>
            <p 
              className="text-[18px] md:text-[20px] font-medium text-[#A1A1A6] max-w-2xl drop-shadow-md leading-relaxed"
              dangerouslySetInnerHTML={{ __html: t('scene5.subtitleHtml') }}
            >
            </p>
          </div>
        </div>

        {/* Chart & Badge Area */}
        <div className="relative w-full h-[70%] flex flex-col items-center justify-start pt-4 md:pt-10">
          {/* 5-A: SVG Radar Chart */}
          <div className="relative w-[400px] h-[400px] md:w-[500px] md:h-[500px]">
          <svg viewBox="0 0 500 500" className="w-full h-full">
            {/* Background Grid */}
            <polygon points="250,50 440,188 368,412 132,412 60,188" fill="none" stroke="#E5E5E5" strokeWidth="2" />
            <polygon points="250,116 376,208 328,356 172,356 124,208" fill="none" stroke="#E5E5E5" strokeWidth="1" />
            <polygon points="250,183 313,229 289,301 211,301 187,229" fill="none" stroke="#E5E5E5" strokeWidth="1" />
            
            {/* Axis Lines */}
            <line x1="250" y1="250" x2="250" y2="50" stroke="#E5E5E5" strokeWidth="1"/>
            <line x1="250" y1="250" x2="440" y2="188" stroke="#E5E5E5" strokeWidth="1"/>
            <line x1="250" y1="250" x2="368" y2="412" stroke="#E5E5E5" strokeWidth="1"/>
            <line x1="250" y1="250" x2="132" y2="412" stroke="#E5E5E5" strokeWidth="1"/>
            <line x1="250" y1="250" x2="60" y2="188" stroke="#E5E5E5" strokeWidth="1"/>

            {/* Labels */}
            <text x="250" y="30" textAnchor="middle" fill="#86868b" fontSize="14" fontWeight="bold">{t('scene5.chart.arch')}</text>
            <text x="460" y="190" fill="#86868b" fontSize="14" fontWeight="bold">{t('scene5.chart.code')}</text>
            <text x="390" y="430" textAnchor="middle" fill="#86868b" fontSize="14" fontWeight="bold">{t('scene5.chart.exec')}</text>
            <text x="110" y="430" textAnchor="middle" fill="#86868b" fontSize="14" fontWeight="bold">{t('scene5.chart.collab')}</text>
            <text x="40" y="190" textAnchor="end" fill="#86868b" fontSize="14" fontWeight="bold">{t('scene5.chart.solve')}</text>

            {/* Candidate Result Overlay Shape */}
            {/* points: 설계(Very Low), 코드(High), 실행력(Very High), 커뮤니케이션(Poor), 문제해결(Good) */}
            <polygon 
              ref={chartFillRef}
              points="250,210 421,194 344,380 203,315 108,204" 
              fill="#ff3b30" 
              opacity="0" 
            />
            {/* Animated Stroke */}
            <polygon 
              ref={chartPathRef}
              points="250,210 421,194 344,380 203,315 108,204" 
              fill="none" 
              stroke="#ff3b30" 
              strokeWidth="4" 
              strokeDasharray="1500"
              strokeDashoffset="1500"
              strokeLinejoin="round"
            />
            {/* Animated Dots at Vertices */}
            <g ref={dotsRef} opacity="0">
              <circle cx="250" cy="210" r="5" fill="#111111" stroke="#ff3b30" strokeWidth="2.5" />
              <circle cx="421" cy="194" r="5" fill="#111111" stroke="#ff3b30" strokeWidth="2.5" />
              <circle cx="344" cy="380" r="5" fill="#111111" stroke="#ff3b30" strokeWidth="2.5" />
              <circle cx="203" cy="315" r="5" fill="#111111" stroke="#ff3b30" strokeWidth="2.5" />
              <circle cx="108" cy="204" r="5" fill="#111111" stroke="#ff3b30" strokeWidth="2.5" />
            </g>
          </svg>
          </div>

          {/* 5-B: NO HIRE Badge */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20 top-[-50px]">
            <div 
              ref={badgeRef}
              className="border-[6px] md:border-8 border-[#ff3b30] text-[#ff3b30] bg-white/90 backdrop-blur-sm px-10 md:px-16 py-6 md:py-8 rounded-[32px] md:rounded-[40px] transform rotate-[-5deg] shadow-[0_40px_100px_rgba(255,59,48,0.3)] opacity-0 will-change-transform"
            >
              <h1 className="text-[60px] md:text-[100px] font-black tracking-tighter leading-none mb-1 md:mb-2 text-center">❌ NO HIRE</h1>
              <p className="text-lg md:text-xl font-bold text-center tracking-widest uppercase opacity-80">{t('scene5.badge.risk')}</p>
            </div>
            
            <div 
              ref={resultTextRef}
              className="mt-8 md:mt-12 bg-[#111111] text-white max-w-[90%] md:max-w-2xl p-4 md:p-6 rounded-2xl shadow-apple-soft text-center opacity-0 will-change-transform"
            >
              <p className="text-base md:text-xl font-medium leading-relaxed font-sans">
                {t('scene5.verdictDetail')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5-C: CTA Section (Normal Scroll, Unpinned) */}
      <section 
        ref={ctaSectionRef}
        className="relative w-full h-[80vh] bg-white flex flex-col items-center justify-center z-20"
      >
        <div className="flex flex-col items-center justify-center text-center max-w-4xl px-10">
          {/* Black Minimal Logo Placeholder */}
          <div className="w-24 h-24 bg-[#111111] text-white rounded-[32px] flex items-center justify-center text-3xl font-black mb-12 shadow-apple-soft">
            JD.
          </div>
          
          <h2 className="text-[48px] md:text-[60px] font-black text-[#111111] leading-tight tracking-[-0.04em] mb-6 whitespace-pre-line">
            {t('scene5.cta.title')}
          </h2>
          <p className="text-[24px] md:text-[30px] font-medium text-[#86868b] mb-16">
            {t('scene5.cta.subtitle')}
          </p>
          
          <div className="flex items-center gap-6">
            <button className="bg-[#0071e3] text-white px-10 py-5 rounded-full text-xl font-bold shadow-[0_10px_20px_rgba(0,113,227,0.3)] hover:scale-105 active:scale-95 transition-transform">
              {t('scene5.cta.btnPrimary')}
            </button>
            <button className="bg-white text-[#111111] border-2 border-[#111111] px-10 py-5 rounded-full text-xl font-bold shadow-apple-soft hover:bg-[#F5F5F7] active:scale-95 transition-all">
              {t('scene5.cta.btnSecondary')}
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Scene5Verdict;
