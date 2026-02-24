import React, { useRef, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AlertCircle, CheckCircle2, User } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Scene3CustomWeapon: React.FC = () => {
  const { t } = useTranslation();
  
  const containerRef = useRef<HTMLDivElement>(null);

  // Refs for elements
  const headerTextRef = useRef<HTMLDivElement>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);
  const leftTagRef = useRef<HTMLDivElement>(null);
  const rightTagRef = useRef<HTMLDivElement>(null);
  const pulseRingRef = useRef<HTMLDivElement>(null);
  
  const canvasContentRef = useRef<HTMLDivElement>(null);
  const textCharsRef = useRef<HTMLSpanElement[]>([]);
  
  const expertCardRef = useRef<HTMLDivElement>(null);
  const lowCardRef = useRef<HTMLDivElement>(null);

  const [words, setWords] = useState<string[]>([]);
  
  useEffect(() => {
    setWords(t('scene3.canvas.question').split(' '));
  }, [t]);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=300%", // 300vh
        scrub: 1,
        pin: true,
      }
    });

    // 3-A: 충돌 및 모핑 (Morphing)
    // 태그들이 양쪽에서 중앙으로 돌진
    tl.fromTo(leftTagRef.current, 
      { x: -500, opacity: 0 }, 
      { x: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }
    )
    .fromTo(rightTagRef.current, 
      { x: 500, opacity: 0 }, 
      { x: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, "<"
    )
    // 충돌 직후 태그들과 헤더 텍스트 사라짐
    .to([leftTagRef.current, rightTagRef.current, headerTextRef.current], { scale: 0.5, opacity: 0, duration: 0.2 }, "+=0.2")
    
    // 중앙 카드 펄스 효과
    .fromTo(pulseRingRef.current, 
      { scale: 1, opacity: 0.5 }, 
      { scale: 2, opacity: 0, duration: 0.4 }, "<"
    )

    // 중앙 카드가 거대한 캔버스로 모핑 (css 변형)
    .to(centerCardRef.current, {
      width: '1000px',
      height: '300px',
      borderRadius: '32px',
      duration: 0.8,
      ease: 'power3.inOut'
    }, "<")

    // 원래 있던 내용은 지우고 캔버스 내용 표시
    .to('.initial-content', { opacity: 0, duration: 0.2 }, "<")
    .to(canvasContentRef.current, { opacity: 1, duration: 0.3 })

    // 3-B: 타이포그래피 등장 & AI 질문 스크러빙 타이핑 (Scrubbing Typewriter)
    // 캔버스가 작아지면서 확보된 공간에 헤더 텍스트 팝업
    .to(headerTextRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, "<0.4")
    
    // 단어 단위로 opacity 0->1
    .fromTo(textCharsRef.current, 
      { opacity: 0, y: 10 }, 
      { opacity: 1, y: 0, duration: 2, stagger: 0.1, ease: 'none' }, "-=0.2"
    )

    // 3-C: 채점표 3D 폴딩 아코디언
    .fromTo(expertCardRef.current,
      { rotateX: -90, opacity: 0, y: -50 },
      { rotateX: 0, opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.4)' }, "+=0.3"
    )
    .fromTo(lowCardRef.current,
      { rotateX: -90, opacity: 0, y: -50 },
      { rotateX: 0, opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.4)' }, "<0.2"
    );

  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-screen bg-[#FFFFFF] overflow-hidden flex flex-col font-sans perspective-[1500px]"
    >
      {/* 3-A: Header Text Area (상단 35% 할당. 완전히 분리된 공간) */}
      <div className="w-full h-[35%] flex flex-col items-center justify-end pb-4 pt-20 relative z-50">
        <div 
          ref={headerTextRef} 
          className="text-center flex flex-col items-center opacity-0 -translate-y-8 will-change-transform bg-white/50 backdrop-blur-md rounded-3xl p-6 shadow-sm"
        >
          <h2 className="text-[36px] md:text-[52px] font-black tracking-tight leading-[1.1] text-[#111111] mb-3 whitespace-pre-line">
            {t('scene3.title')}
          </h2>
          <p 
            className="text-[16px] md:text-[18px] font-medium text-[#86868b] max-w-2xl px-4 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: t('scene3.subtitleHtml') }}
          >
          </p>
        </div>
      </div>

      {/* 3-A & 3-C: Card & Interactive Area (하단 65% 할당) */}
      <div className="relative w-full h-[65%] flex items-start justify-center pt-8">
        
        {/* 3-A: 충돌하는 태그들 */}
        <div className="absolute w-full max-w-[1200px] flex justify-between px-10 z-10 pointer-events-none top-[100px]">
        <div 
          ref={leftTagRef} 
          className="bg-[#111111] text-white px-8 py-4 rounded-2xl shadow-apple-soft text-xl font-bold flex items-center border border-[#333333]"
        >
          {t('scene3.tags.ourStack')}
        </div>
        <div 
          ref={rightTagRef} 
          className="bg-[#FFEBEE] text-[#C62828] px-8 py-4 rounded-2xl shadow-apple-soft text-xl font-bold flex items-center border border-[#FFCDD2]"
        >
          <AlertCircle className="w-6 h-6 mr-2" />
          {t('scene3.tags.risk')}
        </div>
      </div>

        {/* 충돌 이펙트 (Pulse Ring) */}
        <div 
          ref={pulseRingRef}
          className="absolute top-[100px] w-[400px] h-[400px] border-4 border-[#0071e3] rounded-[48px] opacity-0 pointer-events-none"
        ></div>

        {/* 중앙 병합 캔버스 (처음엔 Scene 2의 최종 카드 형태를 띔) */}
        <div 
          ref={centerCardRef} 
          className="relative bg-white shadow-[0_40px_100px_rgba(0,0,0,0.1)] border border-[#E5E5E5] flex flex-col items-center justify-center z-10 overflow-hidden w-[550px] h-[350px] rounded-[48px] will-change-transform mt-[-20px] origin-top"
        >
          {/* Initial Content (Scene 2의 Candidate Card) */}
          <div className="initial-content absolute inset-0 flex flex-col items-center justify-center p-8">
             <div className="w-14 h-14 bg-[#111111] text-white rounded-full flex items-center justify-center mb-2 shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
               <User className="w-6 h-6" />
             </div>
             <h2 className="text-2xl font-black tracking-[-0.04em] mb-1 text-[#111111]">John Doe</h2>
             <p className="text-base font-bold text-[#86868b] mb-4">{t('scene2.role')}</p>
             
             <div className="flex flex-wrap gap-2 w-full justify-center px-4">
             <span className="px-3 py-1 bg-[#E8F5E9] text-[#2E7D32] rounded-full font-bold text-sm border border-[#C8E6C9]">
               Node.js 95%
             </span>
             <span className="px-3 py-1 bg-[#E3F2FD] text-[#1565C0] rounded-full font-bold text-sm border border-[#BBDEFB]">
               React 88%
             </span>
             <span className="px-3 py-1 bg-[#FFEBEE] text-[#C62828] rounded-full font-bold text-sm border border-[#FFCDD2]">
               AWS 20%
             </span>
           </div>
        </div>

        {/* Morph Content (질문 캔버스 내용) */}
        <div 
          ref={canvasContentRef}
          className="absolute inset-0 p-12 flex flex-col justify-center opacity-0"
        >
          <div className="flex flex-col gap-2 mb-6">
            <h2 className="text-sm font-bold text-[#0071e3] tracking-widest uppercase flex items-center gap-2">
              <SparklesIcon /> {t('scene3.canvas.generatedTrigger')}
            </h2>
            <p className="text-[#888888] font-bold text-xl">{t('scene3.canvas.generatedSub')}</p>
          </div>
          <p className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] leading-snug text-[#111111] flex flex-wrap gap-x-3 gap-y-2">
            {words.map((word, i) => (
              <span 
                key={i} 
                ref={(el) => { if (el) textCharsRef.current[i] = el; }}
                className="inline-block"
              >
                {word}
              </span>
            ))}
          </p>
        </div>
        </div>

        {/* 3-C: 폴딩 아코디언 가이드라인 카드 */}
        <div className="absolute top-[280px] w-full max-w-[1000px] flex gap-8 z-10 perspective-[1000px]">
        
        {/* 모범 답안 */}
        <div 
          ref={expertCardRef}
          className="flex-1 bg-[#F1F8E9] p-8 rounded-3xl border border-[#C5E1A5] shadow-[0_20px_40px_rgba(139,195,74,0.15)] origin-top will-change-transform"
        >
          <div className="flex items-center gap-3 mb-4 text-[#2E7D32]">
            <CheckCircle2 className="w-7 h-7" />
            <h3 className="font-bold text-2xl">{t('scene3.guides.expertTitle')}</h3>
          </div>
          <p className="text-[#33691E] text-xl font-medium leading-relaxed">
            {t('scene3.guides.expertText')}
          </p>
        </div>

        {/* 오답 가이드 */}
        <div 
          ref={lowCardRef}
          className="flex-1 bg-[#FFEBEE] p-8 rounded-3xl border border-[#FFCDD2] shadow-[0_20px_40px_rgba(244,67,54,0.15)] origin-top will-change-transform"
        >
          <div className="flex items-center gap-3 mb-4 text-[#C62828]">
            <AlertCircle className="w-7 h-7" />
            <h3 className="font-bold text-2xl">{t('scene3.guides.lowTitle')}</h3>
          </div>
          <p className="text-[#B71C1C] text-xl font-medium leading-relaxed">
            {t('scene3.guides.lowText')}
          </p>
        </div>

      </div>
      </div>

    </section>
  );
};

const SparklesIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>
  </svg>
)

export default Scene3CustomWeapon;
