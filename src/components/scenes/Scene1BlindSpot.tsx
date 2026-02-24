import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const STATIC_PARTICLES = Array.from({ length: 100 }).map((_, i) => {
  const type = i % 5;
  const isDoc = type === 0 || type === 1;
  const sizeClass = isDoc ? 'p-6 w-36 h-48' : type === 2 ? 'p-4 w-48 h-24' : 'p-4 w-56';
  
  return {
    type,
    sizeClass,
    style: {
      top: `${50 + (Math.random() - 0.5) * 160}%`, 
      left: `${50 + (Math.random() - 0.5) * 160}%`,
      transform: `translate(-50%, -50%) translateZ(${Math.random() * -1200}px) rotateX(${Math.random() * 30 - 15}deg) rotateY(${Math.random() * 30 - 15}deg) rotateZ(${Math.random() * 120 - 60}deg)`,
    }
  };
});

const Scene1BlindSpot: React.FC = () => {
  const { t } = useTranslation();
  
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const particleWrapperRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // 200vh 분량의 스크롤 동안 모션을 제어하는 전용 타임라인
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top", // 컨테이너가 뷰포트 상단에 닿을 때 시작
        end: "+=200%",    // 200vh 동안 핀 고정
        scrub: 1,         // 부드러운 스크럽 (1초 딜레이)
        pin: true,        // 화면 고정
      }
    });

    // 1. 텍스트가 심연에서 떠오르며 선명해짐 (Masking Reveal / Focus)
    tl.to(textRef.current, { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.3 })
      
      // 2. 스크롤 진행에 따라 텍스트가 화면 앞으로 다가오며(scale: 1 -> 5) 페이드 아웃
      .to(textRef.current, { scale: 5, opacity: 0, filter: 'blur(20px)', duration: 0.6 }, "+=0.2")
      
      // 3. 텍스트가 사라지면, 파티클과 글로우가 서서히 나타남
      .to(particleWrapperRef.current, { opacity: 1, filter: 'blur(0px)', duration: 0.4 }, "<")
      .to(glowRef.current, { opacity: 1, scale: 2, duration: 0.4 }, "<")

      // 4. 진정한 3D 돌진 (The Rush): 369장의 이력서가 화면을 덮치며 Z축 방향으로 빠르게 관통함
      .to(particleWrapperRef.current, { 
        z: 1500, // 카메라(사용자)를 향해 다가옴 (perspective 2000 기준)
        scale: 2.5, 
        duration: 1.2, 
        ease: "power2.in" 
      })

      // 5. 파티클이 시야를 덮치는 마지막 순간에 플래시뱅 (Flashbang)
      .to(containerRef.current, { backgroundColor: '#FFFFFF', duration: 0.2 }, "-=0.2")
      .to(particleWrapperRef.current, { opacity: 0, duration: 0.2 }, "<");

  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-screen bg-black text-white overflow-hidden flex items-center justify-center perspective-[2000px]"
    >
      {/* 딥 글로우 효과 (아주 어두운 심연에서 뿜어져 나오는 빛) */}
      <div 
        ref={glowRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-0 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(80,80,100,0.4) 0%, rgba(0,0,0,0) 70%)', willChange: 'transform, opacity' }}
      ></div>

      {/* 파티클 래퍼: 글래스모피즘(Glassmorphism)과 3D 공간감 느낌 부여 */}
      <div 
        ref={particleWrapperRef} 
        className="absolute inset-0 flex items-center justify-center opacity-0 pointer-events-none"
        style={{ willChange: 'transform, opacity, filter', transformStyle: 'preserve-3d', filter: 'blur(10px)' }}
      >
        {STATIC_PARTICLES.map((particle, i) => {
          const { type, sizeClass, style } = particle;
          
          return (
            <div 
              key={i} 
              className={`absolute flex items-start justify-start rounded-xl border border-white/5 backdrop-blur-md bg-white/[0.02] shadow-[0_0_30px_rgba(0,0,0,0.5)] overflow-hidden ${sizeClass}`}
              style={style}
            >
              {/* Type 0: 이력서 (사진 + 텍스트 블록) */}
              {type === 0 && (
                <div className="w-full h-full flex flex-col gap-3 opacity-40">
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded-full bg-white/30 shrink-0"></div>
                    <div className="flex flex-col gap-1 w-full">
                      <div className="w-1/2 h-2 bg-white/40 rounded-full"></div>
                      <div className="w-1/3 h-1.5 bg-white/20 rounded-full"></div>
                    </div>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full mt-2"></div>
                  <div className="w-5/6 h-1.5 bg-white/10 rounded-full"></div>
                  <div className="w-4/6 h-1.5 bg-white/10 rounded-full"></div>
                </div>
              )}

              {/* Type 1: 커버레터 / 자기소개서 (빽빽한 텍스트) */}
              {type === 1 && (
                <div className="w-full h-full flex flex-col gap-2 opacity-30 mt-2">
                  <div className="w-1/3 h-2 bg-white/50 rounded-full mb-2"></div>
                  {Array.from({length: 6}).map((_, j) => (
                    <div key={j} className={`h-1 bg-white/20 rounded-full ${j % 2 === 0 ? 'w-full' : 'w-4/5'}`}></div>
                  ))}
                  <div className="w-1/2 h-1 bg-white/20 rounded-full"></div>
                </div>
              )}

              {/* Type 2: 깃허브 잔디 (Contribution Graph) */}
              {type === 2 && (
                <div className="w-full h-full flex flex-col gap-1 opacity-50">
                  <div className="w-1/3 h-2 bg-white/20 rounded-full mb-1"></div>
                  <div className="grid grid-cols-8 gap-0.5">
                    {Array.from({length: 24}).map((_, j) => (
                      <div key={j} className={`aspect-square rounded-[1px] ${j % 3 === 0 ? 'bg-green-500/40' : j % 5 === 0 ? 'bg-green-500/20' : 'bg-white/5'}`}></div>
                    ))}
                  </div>
                </div>
              )}

              {/* Type 3: 복잡한 에러 스택 로그 */}
              {type === 3 && (
                <div className="text-[9px] font-mono text-white/50 leading-tight text-left w-full break-words">
                  <span className="text-red-400 font-bold">{t('scene1.errors.uncaught')}</span><br/>
                  <span className="text-white/30">{t('scene1.errors.network')}</span><br/>
                  <span className="text-white/20 pl-2">at fetchUser (api.js:42:15)</span><br/>
                  <span className="text-white/20 pl-2">at async loadDashboard (dash.js:10:5)</span>
                </div>
              )}

              {/* Type 4: 코드리뷰 (PR 코멘트) */}
              {type === 4 && (
                <div className="text-[10px] font-mono text-white/40 leading-relaxed text-left w-full">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="w-2 h-2 rounded-full bg-yellow-500/50 inline-block"></span>
                    <span className="text-white/60">{t('scene1.errors.reviewer')}</span>
                  </div>
                  <span className="text-white/30" dangerouslySetInnerHTML={{ __html: t('scene1.errors.reviewText') }}></span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* 메인 텍스트 컨테이너 (애플 느낌의 타이포그래피 모션) */}
      <div 
        ref={textRef} 
        className="z-10 text-center flex flex-col items-center gap-6 opacity-0 translate-y-12 scale-95 origin-center blur-sm" 
        style={{ willChange: 'transform, opacity, filter' }}
      >
        <h1 className="text-[64px] md:text-[88px] font-black tracking-tight leading-[1.1] bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 drop-shadow-xl whitespace-pre-line">
          {t('scene1.title')}
        </h1>
        <p 
          className="text-[20px] md:text-[28px] font-medium text-[#888888] tracking-tight max-w-2xl leading-relaxed mt-4"
          dangerouslySetInnerHTML={{ __html: t('scene1.subtitleHtml') }}
        >
        </p>
      </div>
    </section>
  );
};

export default Scene1BlindSpot;
