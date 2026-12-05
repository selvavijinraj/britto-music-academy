import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import frameList from '../../assets/frameList.json';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = frameList.length;
const DEFAULT_SUBTITLE = 'Creating moments through melodies, rhythm, and sound.';

const PROMO_MESSAGES = [
  {
    maxProgress: 0.17,
    lead: 'Experience the World of Instruments',
    accent: 'Through One Keyboard',
    subtitle: DEFAULT_SUBTITLE,
  },
  {
    maxProgress: 0.35,
    lead: 'Rockschool & Trinity',
    accent: 'College London',
    subtitle:
      'Music classes are conducted based on Rockschool (RSL) and Trinity College London syllabi, with regular examinations conducted.',
  },
  {
    maxProgress: 0.52,
    lead: 'Flexible',
    accent: 'Timings',
    subtitle: DEFAULT_SUBTITLE,
  },
  {
    maxProgress: 0.7,
    lead: 'Online & Offline',
    accent: 'Classes',
    subtitle: DEFAULT_SUBTITLE,
  },
  {
    maxProgress: 0.85,
    lead: 'Free 20-Minute',
    accent: 'Demo',
    subtitle: DEFAULT_SUBTITLE,
  },
  {
    maxProgress: 1.01,
    lead: 'Regular Music',
    accent: 'Examinations',
    subtitle: DEFAULT_SUBTITLE,
  },
];

function getMessageIndex(progress) {
  for (let i = 0; i < PROMO_MESSAGES.length; i += 1) {
    if (progress < PROMO_MESSAGES[i].maxProgress) {
      return i;
    }
  }
  return PROMO_MESSAGES.length - 1;
}

export default function Hero() {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const headlineRef = useRef(null);
  const leadRef = useRef(null);
  const accentRef = useRef(null);
  const subtitleRef = useRef(null);
  const imagesRef = useRef(new Array(TOTAL_FRAMES));
  const currentFrameRef = useRef(0);
  const currentMessageIndexRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const heroEl = heroRef.current;
    if (!canvas || !heroEl || TOTAL_FRAMES === 0) return undefined;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return undefined;

    let isUnmounted = false;
    let rafId = null;

    const findNearestReadyImage = (targetIndex) => {
      const images = imagesRef.current;
      const direct = images[targetIndex];
      if (direct && direct.complete && direct.naturalWidth > 0) {
        return direct;
      }
      for (let offset = 1; offset < TOTAL_FRAMES; offset += 1) {
        const prev = images[targetIndex - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) return prev;
        const next = images[targetIndex + offset];
        if (next && next.complete && next.naturalWidth > 0) return next;
      }
      return null;
    };

    const drawFrame = (index) => {
      const img = findNearestReadyImage(index);
      if (!img) return;

      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#080808';
      ctx.fillRect(0, 0, rect.width, rect.height);

      const scale = Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const focalX = rect.width <= 900 ? 0.5 : 0.54;
      const focalY = rect.width <= 900 ? 0.45 : 0.5;
      const drawX = (rect.width - drawW) * focalX;
      const drawY = (rect.height - drawH) * focalY;

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
    };

    const scheduleDraw = (index) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!isUnmounted) {
          drawFrame(index);
        }
      });
    };

    const firstImg = new Image();
    firstImg.decoding = 'async';
    firstImg.src = frameList[0];
    imagesRef.current[0] = firstImg;
    firstImg.onload = () => {
      if (!isUnmounted && currentFrameRef.current === 0) {
        scheduleDraw(0);
      }
    };

    const isDesktopViewport = () => window.matchMedia('(min-width: 769px)').matches;

    const preloadRemainingFrames = () => {
      for (let i = 1; i < TOTAL_FRAMES; i += 1) {
        if (imagesRef.current[i]) continue;
        const img = new Image();
        img.decoding = 'async';
        img.src = frameList[i];
        imagesRef.current[i] = img;
      }
    };

    if (isDesktopViewport()) {
      preloadRemainingFrames();
    }

    const handleResize = () => {
      if (isDesktopViewport()) {
        preloadRemainingFrames();
      } else {
        currentFrameRef.current = 0;
        currentMessageIndexRef.current = 0;
      }
      scheduleDraw(currentFrameRef.current);
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const transitionToMessage = (nextMsgIndex, isForward = true) => {
      if (
        isUnmounted ||
        !headlineRef.current ||
        !leadRef.current ||
        !accentRef.current
      ) {
        return;
      }

      currentMessageIndexRef.current = nextMsgIndex;
      const nextMsg = PROMO_MESSAGES[nextMsgIndex];
      const headlineEl = headlineRef.current;
      const subtitleEl = subtitleRef.current;

      gsap.killTweensOf([headlineEl, subtitleEl].filter(Boolean));
      gsap.to([headlineEl, subtitleEl].filter(Boolean), {
        opacity: 0,
        y: isForward ? -16 : 16,
        duration: 0.16,
        ease: 'power2.in',
        onComplete: () => {
          if (
            isUnmounted ||
            !headlineRef.current ||
            !leadRef.current ||
            !accentRef.current
          ) {
            return;
          }
          leadRef.current.textContent = nextMsg.lead;
          accentRef.current.textContent = nextMsg.accent;
          if (subtitleRef.current) {
            subtitleRef.current.textContent = nextMsg.subtitle;
          }
          gsap.fromTo(
            [headlineRef.current, subtitleRef.current].filter(Boolean),
            { opacity: 0, y: isForward ? 18 : -18 },
            { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
          );
        },
      });
    };

    const mm = gsap.matchMedia();
    mm.add('(min-width: 769px)', () => {
      const state = { frame: 0 };

      gsap.to(state, {
        frame: TOTAL_FRAMES - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: '+=2400',
          pin: true,
          pinSpacing: true,
          scrub: 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const nextIndex = Math.min(
              TOTAL_FRAMES - 1,
              Math.max(0, Math.round(self.progress * (TOTAL_FRAMES - 1)))
            );
            if (nextIndex !== currentFrameRef.current) {
              currentFrameRef.current = nextIndex;
              scheduleDraw(nextIndex);
            }

            const nextMsgIndex = getMessageIndex(self.progress);
            const prevMsgIndex = currentMessageIndexRef.current;
            if (nextMsgIndex !== prevMsgIndex) {
              transitionToMessage(nextMsgIndex, nextMsgIndex > prevMsgIndex);
            }
          },
        },
      });
    });

    mm.add('(max-width: 768px)', () => {
      currentFrameRef.current = 0;
      currentMessageIndexRef.current = 0;
      scheduleDraw(0);
      if (leadRef.current && accentRef.current) {
        leadRef.current.textContent = PROMO_MESSAGES[0].lead;
        accentRef.current.textContent = PROMO_MESSAGES[0].accent;
      }
      if (subtitleRef.current) {
        subtitleRef.current.textContent = PROMO_MESSAGES[0].subtitle;
      }

      const mobileTimer = setInterval(() => {
        const nextIdx = (currentMessageIndexRef.current + 1) % PROMO_MESSAGES.length;
        transitionToMessage(nextIdx, true);
      }, 3500);

      return () => clearInterval(mobileTimer);
    });

    const refreshTimer = setTimeout(() => {
      if (!isUnmounted) ScrollTrigger.refresh();
    }, 100);

    return () => {
      isUnmounted = true;
      clearTimeout(refreshTimer);
      if (rafId) cancelAnimationFrame(rafId);
      if (headlineRef.current) gsap.killTweensOf(headlineRef.current);
      if (subtitleRef.current) gsap.killTweensOf(subtitleRef.current);
      window.removeEventListener('resize', handleResize);
      mm.revert();
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" ref={heroRef} className="hero" aria-label="Hero showcase">
      <div className="hero__media" aria-hidden="true">
        <canvas ref={canvasRef} className="hero__canvas" />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__content">
        <motion.div
          className="hero__text-group"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.h1
            ref={headlineRef}
            className="hero__title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            <span ref={leadRef} className="hero__title-lead">
              {PROMO_MESSAGES[0].lead}
            </span>
            <span ref={accentRef} className="hero__title-accent">
              {PROMO_MESSAGES[0].accent}
            </span>
          </motion.h1>

          <motion.p
            ref={subtitleRef}
            className="hero__subtitle"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.45 }}
          >
            {PROMO_MESSAGES[0].subtitle}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.6 }}
          >
            <Link to="/book-class" className="btn btn--gold">
              BOOK A CLASS
            </Link>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => scrollToSection('contact')}
            >
              GET IN TOUCH
            </button>
          </motion.div>
        </motion.div>
      </div>

      <button
        type="button"
        className="hero__scroll-cue animate-scroll-cue"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll down to About section"
      >
        <span className="hero__scroll-label">SCROLL</span>
        <ChevronDown size={18} />
      </button>
    </section>
  );
}
