import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, FastForward, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Scene1BlindSpot from '../components/scenes/Scene1BlindSpot';
import Scene2DeepProfiling from '../components/scenes/Scene2DeepProfiling';
import Scene3CustomWeapon from '../components/scenes/Scene3CustomWeapon';
import Scene4Realtime from '../components/scenes/Scene4Realtime';
import Scene5Verdict from '../components/scenes/Scene5Verdict';

const PitchDeckView: React.FC = () => {
  const { t, i18n } = useTranslation();
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [showControls, setShowControls] = useState(true);
  
  const requestRef = useRef<number>(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const baseSpeed = 3; // pixels per frame at 1x speed

  const animateScroll = () => {
    if (isPlaying) {
      window.scrollBy(0, baseSpeed * speedMultiplier);
    }
    requestRef.current = requestAnimationFrame(animateScroll);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animateScroll);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying, speedMultiplier]);

  useEffect(() => {
    const handleActivity = () => {
      setShowControls(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      // 마우스 움직임이나 스크롤 후 0.5초가 지나면 컨트롤바가 스르륵 내려가서 숨김 처리됨
      timeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 500);
    };

    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keydown', handleActivity);
    window.addEventListener('wheel', handleActivity); // scroll 대신 wheel 사용 (자동 스크롤 시 안 보이게)
    window.addEventListener('touchstart', handleActivity);

    // 컴포넌트 마운트 시 최초 타이머 시작
    handleActivity();

    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('wheel', handleActivity);
      window.removeEventListener('touchstart', handleActivity);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const cycleSpeed = () => {
    setSpeedMultiplier(prev => 
      prev === 1 ? 1.5 : 
      prev === 1.5 ? 2 : 
      prev === 2 ? 3 : 
      prev === 3 ? 4 : 1
    );
  };

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'ko' ? 'en' : 'ko');
  };

  return (
    <div className="w-full relative bg-white">
      <Scene1BlindSpot />
      <Scene2DeepProfiling />
      <Scene3CustomWeapon />
      <Scene4Realtime />
      <Scene5Verdict />

      {/* Global Control Bar */}
      <div 
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-white/80 backdrop-blur-xl border border-black/10 shadow-[0_20px_40px_rgba(0,0,0,0.1)] px-6 py-4 rounded-[32px] transition-all duration-500 transform ${showControls ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12 pointer-events-none'}`}
        onMouseEnter={() => {
          // 마우스를 컨트롤바 위에 올렸을 때는 숨기지 않도록 함
          setShowControls(true);
          if (timeoutRef.current) clearTimeout(timeoutRef.current);
        }}
        onMouseLeave={() => {
          // 컨트롤바에서 마우스가 나가면 다시 0.5초 타이머 시작
          if (timeoutRef.current) clearTimeout(timeoutRef.current);
          timeoutRef.current = setTimeout(() => setShowControls(false), 500);
        }}
      >
        
        <button 
          onClick={togglePlay}
          className="w-12 h-12 flex items-center justify-center bg-[#111111] text-white rounded-full hover:scale-105 active:scale-95 transition-transform shadow-md"
        >
          {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
        </button>

        <div className="w-px h-8 bg-black/10 mx-2"></div>

        <button 
          onClick={cycleSpeed}
          className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-black/5 text-[#111111] font-bold text-sm transition-colors"
        >
          <FastForward className="w-4 h-4" />
          {speedMultiplier}{t('global.speed')}
        </button>
        
        <div className="w-px h-8 bg-black/10 mx-2"></div>
        
        <button 
          onClick={toggleLanguage}
          className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-black/5 text-[#111111] font-bold text-sm transition-colors"
        >
          <Globe className="w-4 h-4" />
          {i18n.language === 'ko' ? 'EN' : 'KO'}
        </button>
      </div>
    </div>
  );
};

export default PitchDeckView;
