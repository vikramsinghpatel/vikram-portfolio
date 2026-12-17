import { useEffect, useState } from 'react';

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');
  const [activeStep, setActiveStep] = useState<number>(0);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setProgress(pct);

      // Scroll-spy for top navbar links
      const sectionIds = ['work', 'process', 'skills', 'experience', 'about'];
      let currentSection = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= 120) {
            currentSection = id;
          }
        }
      }
      setActiveSection(currentSection);

      // Workflow step progress inside #process
      const processEl = document.getElementById('process');
      if (processEl) {
        const rect = processEl.getBoundingClientRect();
        const triggerPoint = window.innerHeight * 0.6;
        if (rect.top > triggerPoint) {
          setActiveStep(0);
        } else if (rect.bottom < window.innerHeight * 0.35) {
          setActiveStep(2);
        } else {
          const ratio = (triggerPoint - rect.top) / Math.max(rect.height, 1);
          setActiveStep(ratio < 0.33 ? 0 : ratio < 0.66 ? 1 : 2);
        }
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return { progress, activeSection, activeStep };
}
