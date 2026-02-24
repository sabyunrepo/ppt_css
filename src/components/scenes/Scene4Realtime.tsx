import React, { useRef, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Camera, Mic, Volume2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Scene4Realtime: React.FC = () => {
  const { t } = useTranslation();
  
  const containerRef = useRef<HTMLDivElement>(null);
  const waveformRef = useRef<HTMLDivElement>(null);
  
  const subtitleContainerRef = useRef<HTMLDivElement>(null);
  const bgWarningRef = useRef<HTMLDivElement>(null);
  const headerTextRef = useRef<HTMLDivElement>(null);
  
  const liveAssistCardRef = useRef<HTMLDivElement>(null);
  
  // 가짜 후보자 발언 텍스트
  const words = t('scene4.interview.candidateText').split(' ');
  
  useGSAP(() => {
    // 무한 반복되는 가짜 오디오 파형 애니메이션
    const waveAnim = gsap.to('.wave-bar', {
      scaleY: "random(0.1, 1.5)",
      duration: 0.1,
      repeat: -1,
      yoyo: true,
      stagger: 0.05,
      ease: "none"
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=300%", // 300vh for Scene 4
        scrub: 1,
        pin: true,
      }
    });

    // 4-A: 기존 헤더 텍스트(소개 문구)가 스크롤 시 먼저 부드럽게 사라짐
    tl.to(headerTextRef.current, { opacity: 0, y: -20, duration: 0.5 })

    // 4-B: 헤더가 사라진 후, 실시간 화상 인터뷰 자막 오토 타이핑 시작 (class selector 활용)
    .fromTo('.word-anim',
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 2, stagger: 0.1, ease: 'none' }
    )
    
    // 4-C: 개입의 포착
    // 1) 문제가 되는 단어 부분에 노란색 형광펜 배경색 칠해짐
    .to('.highlight-target', {
      backgroundColor: '#FFE600',
      color: '#000000',
      duration: 0.3,
    }, "+=0.3")
    // 2) 백그라운드에 에러 표시 깜빡임
    .fromTo(bgWarningRef.current, 
      { opacity: 0, scale: 0.8 }, 
      { opacity: 0.05, scale: 1, duration: 0.5, ease: 'power2.out' }, "<"
    )
    // 3) 전체 화면 미세 줌인 (긴장감 고조)
    .to(containerRef.current, { scale: 1.05, duration: 2, ease: 'power1.inOut' }, "<")
    // 4) 파형 느려짐 (Slow-motion) - JS 객체의 시간 비율(timeScale) 조정
    .add(() => { gsap.to(waveAnim, { timeScale: 0.2, duration: 1 }) }, "<")

    // 4-C: AI의 꼬리 질문 찔러넣기
    // 배경 컴포넌트들 블러 처리
    .to([subtitleContainerRef.current, waveformRef.current], {
      filter: 'blur(10px)',
      opacity: 0.5,
      duration: 0.5
    }, "+=0.5")
    // 라이브 어시스트 카드 역동적으로 공격적인 등장 (power4.out)
    .fromTo(liveAssistCardRef.current,
      { y: 300, scale: 0.5, opacity: 0, rotateX: 30 },
      { y: 0, scale: 1, opacity: 1, rotateX: 0, duration: 0.8, ease: 'power4.out' }, "<"
    )
    // 줌아웃을 살짝하면서 핀 해제 전 여유 공간
    .to(containerRef.current, { scale: 1, duration: 1 }, "+=0.5");

  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-screen bg-[#0A0A0A] text-[#E5E5E5] overflow-hidden flex flex-col font-sans"
    >
      {/* 4-B 용 백그라운드 희미한 위험 신호 */}
      <div 
        ref={bgWarningRef}
        className="absolute inset-0 flex items-center justify-center opacity-0 pointer-events-none"
      >
        <span className="text-[200px] font-black text-[#ff3b30] uppercase tracking-tighter mix-blend-screen text-center leading-none">
          {t('scene4.bgText')}
        </span>
      </div>

      {/* 4-A Header Text */}
      <div 
        ref={headerTextRef}
        className="absolute top-[15%] w-full flex flex-col items-center gap-4 z-10 text-center pointer-events-none px-4"
      >
        <h2 className="text-[48px] md:text-[64px] font-black tracking-tight leading-tight text-white drop-shadow-xl whitespace-pre-line">
          {t('scene4.title')}
        </h2>
        <p 
          className="text-[18px] md:text-[20px] font-medium text-[#A1A1A6] max-w-2xl drop-shadow-md leading-relaxed"
          dangerouslySetInnerHTML={{ __html: t('scene4.subtitleHtml') }}
        >
        </p>
      </div>

      {/* Top Header: 화상 면접 UI */}
      <div className="w-full h-16 border-b border-[#333333] flex items-center justify-between px-6 z-10 bg-[#0A0A0A]/50 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="w-3 h-3 rounded-full bg-[#ff3b30]"></div>
          <span className="text-sm font-bold tracking-widest text-[#ff3b30]">REC</span>
          <span className="text-sm font-medium text-[#888888]">12:45:03</span>
        </div>
        <div className="flex items-center gap-6 text-[#888888]">
          <Mic className="w-5 h-5 hover:text-white transition-colors cursor-pointer" />
          <Camera className="w-5 h-5 hover:text-white transition-colors cursor-pointer" />
          <Volume2 className="w-5 h-5 hover:text-white transition-colors cursor-pointer" />
        </div>
      </div>

      {/* Central Screen Area (Candidate Video Placeholder & Subtitles) */}
      <div className="flex-1 flex flex-col items-center justify-center relative p-10 z-10">
        
        {/* Subtitles Area */}
        <div 
          ref={subtitleContainerRef}
          className="max-w-[1200px] text-center will-change-transform"
        >
          <div className="text-[48px] md:text-[64px] font-semibold leading-tight tracking-[-0.03em] flex flex-wrap justify-center gap-x-4 gap-y-2">
            {words.map((word, i) => {
              // 영어 버전/한국어 버전에 따라 타겟 단어 위치가 다름
              // 편의상 중간 단어들을 강조 표시 (임시 휴리스틱)
              const isTarget = i > words.length * 0.3 && i < words.length * 0.6;
              return (
                <span 
                  key={i} 
                  className={`word-anim inline-block px-2 rounded-xl transition-colors duration-300 opacity-0 ${isTarget ? 'highlight-target' : ''}`}
                >
                  {word}
                </span>
              );
            })}
          </div>
        </div>

      </div>

      {/* Bottom Area: Audio Waveforms */}
      <div 
        ref={waveformRef}
        className="h-32 w-full border-t border-[#333333] flex items-end justify-center pb-6 gap-20 z-10 bg-[#0A0A0A]/80 backdrop-blur-lg will-change-transform"
      >
        {/* Interviewer Wave (Blue) */}
        <div className="flex flex-col items-center gap-3">
          <span className="text-xs font-bold text-[#0071e3] tracking-widest uppercase">{t('scene4.interview.interviewerLabel')}</span>
          <div className="flex items-center h-12 gap-1 px-4">
            {Array.from({ length: 15 }).map((_, i) => (
              <div key={i} className="w-1.5 h-full bg-[#0071e3]/40 rounded-full" />
            ))}
          </div>
        </div>

        {/* Candidate Wave (Red) */}
        <div className="flex flex-col items-center gap-3">
          <span className="text-xs font-bold text-[#ff3b30] tracking-widest uppercase">{t('scene4.interview.candidateLabel')}</span>
          <div className="flex items-center h-12 gap-1 px-4">
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className="wave-bar w-1.5 h-full bg-[#ff3b30] rounded-full origin-bottom" />
            ))}
          </div>
        </div>
      </div>

      {/* 4-C: Live Assist Card (팝업 꼬리 질문) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
        <div 
          ref={liveAssistCardRef}
          className="bg-[#1C1C1E] border border-[#34C759] p-10 rounded-[40px] shadow-[0_30px_60px_rgba(52,199,89,0.15)] max-w-[800px] flex flex-col items-center text-center will-change-transform"
        >
          <div className="w-16 h-16 bg-[#34C759]/10 rounded-full flex items-center justify-center mb-6 border border-[#34C759]/30">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#34C759" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
          </div>
          <h3 className="text-[#34C759] font-bold text-2xl tracking-widest uppercase mb-4">{t('scene4.aiHUD.verdictTitle')}</h3>
          <p className="text-xl font-medium text-[#A1A1A6] mb-8 leading-relaxed">
            {t('scene4.aiHUD.verdictDesc')}
          </p>
          <div className="w-full bg-[#2C2C2E] p-6 rounded-2xl border border-[#3A3A3D]">
            <p className="text-2xl font-bold text-white leading-snug">
              {t('scene4.aiHUD.actionText')}
            </p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Scene4Realtime;
