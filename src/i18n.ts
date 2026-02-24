import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// =====================================
// Korean Translation (ko)
// =====================================
const translationKo = {
  // Global & Controls
  global: {
    autoPlaying: "Auto Playing",
    speed: "x"
  },
  
  // Scene 1: Blind Spot
  scene1: {
    title: "이력서는 완벽합니다.\n실력도 그럴까요?",
    subtitleHtml: "기술 면접관의 감에 의존하던 시대는 끝났습니다.<br className=\"md:hidden\" /><span className=\"text-[#E5E5E5]\">서류의 거짓말을 꿰뚫어 보는 단 하나의 AI 검증기.</span>",
    errors: {
      uncaught: "Uncaught (in promise) Error:",
      network: "Network timeout at API connection",
      reviewer: "Reviewer:",
      reviewText: "This logic has a race condition.<br/>Please refactor using useMemo."
    }
  },

  // Scene 2: Deep Profiling
  scene2: {
    title: "키워드는 누구나 씁니다.\n증명은 데이터로 합니다.",
    subtitleHtml: "깃허브(GitHub) 저장소 링크 하나면 충분합니다.<br/>이력서의 화려한 단어들을 실제 커밋 로그와 실시간으로 교차 검증합니다.",
    searchPlaceholder: "github.com/candidate-repo",
    analyzeBtn: "Analyze",
    keywords: {
      left: "이력서 요약",
      leftSub: "Extracted Keywords",
      right: "실제 역량 파악",
      rightSub: "Actual Commits"
    },
    lackOfEvidence: "Lack of Evidence",
    role: "Senior Backend Developer"
  },

  // Scene 3: Custom Weapon
  scene3: {
    title: "모든 약점을 파고드는,\n단 하나의 질문.",
    subtitleHtml: "지원자의 약점과 우리 회사의 기술 스택이 충돌하는 지점.<br className=\"hidden md:block\" />JittDa AI가 그곳을 정확히 조준하는 <span className=\"text-[#111111]\">'면접 전용 압박 질문'</span>을 생성합니다.",
    tags: {
      ourStack: "Our Stack: Microservices",
      risk: "Risk: Lack of Distributed System Exp"
    },
    canvas: {
      generatedTrigger: "JittDa AI generated question",
      generatedSub: "지원자의 약점과 회사의 기술 스택이 충돌하는 지점",
      question: "대용량 트래픽 처리 경험이 없으신데, 우리 회사의 마이크로서비스 아키텍처에 어떻게 기여할 수 있습니까?"
    },
    guides: {
      expertTitle: "모범 답안 (Expert)",
      expertText: "\"메시지 큐(Kafka/RabbitMQ) 도입, 로드밸런서 설정, 서킷 브레이커 패턴 언급.\"",
      lowTitle: "오답/초보 (Low)",
      lowText: "\"단순 서버 스케일업(RAM 추가), PM2/컨테이너 강제 재시작 해결 언급 시 감점.\""
    }
  },

  // Scene 4: Real-time Assist
  scene4: {
    title: "면접관의 귀에 속삭이는\n가장 강력한 조력자.",
    subtitleHtml: "지원자의 답변이 끝나는 즉시, 진위 여부를 판별합니다.<br />꼬리 질문과 기술적 모순점을 실시간으로 화면에 띄워드립니다.",
    bgText: "LACK OF EVIDENCE",
    interview: {
      candidateLabel: "Candidate",
      candidateText: "아 네, 저는 Redis를 활용해서 캐싱 시스템을 구축한 경험이 있습니다. 처리 속도가 30% 증가했습니다.",
      interviewerLabel: "Interviewer",
      interviewerText: "Redis 서버 장애 시 발생할 수 있는 캐시 스탬피드(Cache Stampede) 현상은 어떻게 방지하셨나요?"
    },
    aiHUD: {
      title: "JittDa AI Analysis",
      verdictTitle: "VERDICT: EXAGGERATED",
      verdictDesc: "지원자의 GitHub 로그에서 Redis 클러스터링 및 예외 처리 설정 경험이 발견되지 않았습니다. 단순 인메모리 적용 가능성 높음.",
      actionTitle: "RECOMMENDED ACTION:",
      actionText: "캐시 서버 장애 시 DB 부하를 막기 위한 구체적 전략(Locking, Jitter) 요구."
    }
  },

  // Scene 5: The Verdict
  scene5: {
    title: "단 한 번의 채용 실패.\n최소 4,000만 원의 손실.",
    subtitleHtml: "타협하지 마세요.<br/>직감 대신, 데이터가 판결을 내립니다.",
    chart: {
      arch: "아키텍처 설계",
      code: "코드 품질",
      exec: "실행력",
      collab: "협업 커뮤니케이션",
      solve: "문제 해결력"
    },
    badge: {
      risk: "Risk: High"
    },
    verdictDetail: "\"단기 퍼포먼스는 우수하나, 확장성 있는 시스템 설계 역량이 치명적으로 부족합니다. 1년 내 기술 부채 폭발이 예상됩니다.\"",
    cta: {
      title: "지금 바로 귀하의 첫 번째 개발자를\n검증해 보세요.",
      subtitle: "JittDa로 완벽하게 예방하십시오.",
      btnPrimary: "무료로 GitHub 분석하기",
      btnSecondary: "Contact Sales"
    }
  }
};

// =====================================
// English Translation (en)
// =====================================
const translationEn = {
  // Global & Controls
  global: {
    autoPlaying: "Auto Playing",
    speed: "x"
  },

  // Scene 1: Blind Spot
  scene1: {
    title: "The resume is perfect.\nBut are their skills?",
    subtitleHtml: "The era of relying on an interviewer's intuition is over.<br className=\"md:hidden\" /><span className=\"text-[#E5E5E5]\">The only AI verifier that sees through the lies on paper.</span>",
    errors: {
      uncaught: "Uncaught (in promise) Error:",
      network: "Network timeout at API connection",
      reviewer: "Reviewer:",
      reviewText: "This logic has a race condition.<br/>Please refactor using useMemo."
    }
  },

  // Scene 2: Deep Profiling
  scene2: {
    title: "Anyone can write keywords.\nData proves the truth.",
    subtitleHtml: "A single GitHub repository link is all we need.<br/>We cross-validate the fancy words on the resume against actual commit logs in real-time.",
    searchPlaceholder: "github.com/candidate-repo",
    analyzeBtn: "Analyze",
    keywords: {
      left: "Resume Summary",
      leftSub: "Extracted Keywords",
      right: "True Capabilities",
      rightSub: "Actual Commits"
    },
    lackOfEvidence: "Lack of Evidence",
    role: "Senior Backend Developer"
  },

  // Scene 3: Custom Weapon
  scene3: {
    title: "One single question\nto expose every weakness.",
    subtitleHtml: "The exact point where the candidate's weakness collides with our tech stack.<br className=\"hidden md:block\" />JittDa AI generates a targeted <span className=\"text-[#111111]\">'pressure question'</span> precisely for that spot.",
    tags: {
      ourStack: "Our Stack: Microservices",
      risk: "Risk: Lack of Distributed System Exp"
    },
    canvas: {
      generatedTrigger: "JittDa AI generated question",
      generatedSub: "Intersection of candidate weakness & company stack",
      question: "You have no experience handling massive traffic. How would you contribute to our company's microservices architecture?"
    },
    guides: {
      expertTitle: "Ideal Answer (Expert)",
      expertText: "\"Should mention adopting message queues (Kafka/RabbitMQ), load balancer setup, and circuit breaker patterns.\"",
      lowTitle: "Red Flags (Low)",
      lowText: "\"Deduct points for merely mentioning server scale-up (adding RAM) or forced restarts via PM2/Containers.\""
    }
  },

  // Scene 4: Real-time Assist
  scene4: {
    title: "An interviewer's\nmost powerful ally.",
    subtitleHtml: "As soon as the candidate answers, we verify the truth.<br />Deep-dive questions and technical contradictions are displayed in real-time.",
    bgText: "LACK OF EVIDENCE",
    interview: {
      candidateLabel: "Candidate",
      candidateText: "Ah yes, I have experience building a caching system using Redis. It improved processing speeds by 30%.",
      interviewerLabel: "Interviewer",
      interviewerText: "How did you prevent the Cache Stampede phenomenon that can occur when the Redis server goes down?"
    },
    aiHUD: {
      title: "JittDa AI Analysis",
      verdictTitle: "VERDICT: EXAGGERATED",
      verdictDesc: "No evidence found in GitHub logs regarding Redis clustering or exception handling configurations. Highly likely to be a simple in-memory implementation.",
      actionTitle: "RECOMMENDED ACTION:",
      actionText: "Demand specific strategies (e.g., Locking, Jitter) for preventing database overload during cache failures."
    }
  },

  // Scene 5: The Verdict
  scene5: {
    title: "One bad hire.\nAt least $30,000 lost.",
    subtitleHtml: "Do not compromise.<br/>Let data make the verdict, not intuition.",
    chart: {
      arch: "Architecture",
      code: "Code Quality",
      exec: "Execution",
      collab: "Communication",
      solve: "Problem Solving"
    },
    badge: {
      risk: "Risk: High"
    },
    verdictDetail: "\"Excellent short-term performance, but critically lacks scalable system design skills. A technical debt explosion is expected within a year.\"",
    cta: {
      title: "Verify your first\ndeveloper right now.",
      subtitle: "Prevent disasters perfectly with JittDa.",
      btnPrimary: "Analyze GitHub for Free",
      btnSecondary: "Contact Sales"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: translationEn },
      ko: { translation: translationKo }
    },
    lng: "ko", // Default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false // React natively escapes HTML
    }
  });

export default i18n;
