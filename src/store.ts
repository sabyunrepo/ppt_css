import { create } from 'zustand';

export type DesignSystem = 'presentation' | 'landing_page';

export interface SlideContent {
  fileName?: string;
  url?: string;
  skills?: any[];
  question?: string;
  positiveCriteria?: string;
  negativeCriteria?: string;
  reason?: string;
  [key: string]: any;
}

export interface Slide {
  id: string;
  type: string;
  prompt?: string;
  content: SlideContent;
  customCss?: string;
}

export interface Presentation {
  id: string;
  title: string;
  designSystem: DesignSystem;
  slides: Slide[];
}

interface AppState {
  currentPresentation: Presentation | null;
  setCurrentPresentation: (presentation: Presentation) => void;
  updatePresentationPrompts: (prompt: string, designSystem: DesignSystem) => void;
  addSlide: (slide: Slide) => void;
  updateSlide: (slideId: string, updates: Partial<Slide>) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentPresentation: null,
  
  setCurrentPresentation: (presentation) => set({ currentPresentation: presentation }),
  
  updatePresentationPrompts: (title, designSystem) => set((state) => {
    // New 5-Scene Script Data
    const mockSlides: Slide[] = [
      {
        id: crypto.randomUUID(),
        type: 'scene-1-input',
        prompt: "Scene 1: The Input (0:00 - 0:08)",
        content: {
          title: "Upload. JittDa handles the rest.",
          fileName: "Resume.pdf",
          url: "github.com/candidate-repo",
          buttonLabel: "Generate Interview"
        }
      },
      {
        id: crypto.randomUUID(),
        type: 'scene-2-extraction',
        prompt: "Scene 2: The Extraction (0:08 - 0:15)",
        content: {
          title: "Deep-dive into 1,200+ Commits.",
          candidate: "Senior Backend",
          skills: [
            { name: "Python 3.x", match: "95%" },
            { name: "FastAPI", match: "75%" },
            { name: "AWS S3", match: "50%" }
          ]
        }
      },
      {
        id: crypto.randomUUID(),
        type: 'scene-3-killer-feature',
        prompt: "Scene 3: The Killer Feature (0:15 - 0:30)",
        content: {
          title: "Evaluate with Data. Not Gut Feeling.",
          question: "How did you troubleshoot and resolve database connection leaks in FastAPI with SQLAlchemy during high-traffic spikes?",
          expert: "🟢 Expert: Configured pool_size & max_overflow. Monitored via Prometheus.",
          low: "🔴 Low: Relied on defaults. Restarted server upon crash."
        }
      },
      {
        id: crypto.randomUUID(),
        type: 'scene-4-decision',
        prompt: "Scene 4: The Decision (0:30 - 0:40)",
        content: {
          title: "Prevent expensive hiring mistakes.",
          decision: "❌ NO HIRE",
          subtext: "Risk: Lacks large-scale distributed system experience."
        }
      },
      {
        id: crypto.randomUUID(),
        type: 'scene-5-outro',
        prompt: "Scene 5: Outro (0:40 - 0:45)",
        content: {
          logo: "JittDa",
          url: "jittda.com"
        }
      }
    ];

    return {
      currentPresentation: state.currentPresentation ? {
        ...state.currentPresentation,
        title,
        designSystem,
        slides: mockSlides // reset slides for demo
      } : {
        id: crypto.randomUUID(),
        title,
        designSystem,
        slides: mockSlides
      }
    };
  }),

  addSlide: (slide) => set((state) => {
    if (!state.currentPresentation) return state;
    return {
      currentPresentation: {
        ...state.currentPresentation,
        slides: [...state.currentPresentation.slides, slide]
      }
    };
  }),

  updateSlide: (slideId, updates) => set((state) => {
    if (!state.currentPresentation) return state;
    return {
      currentPresentation: {
        ...state.currentPresentation,
        slides: state.currentPresentation.slides.map(slide => 
          slide.id === slideId ? { ...slide, ...updates } : slide
        )
      }
    };
  }),
}));
