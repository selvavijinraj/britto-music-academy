import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let rafId = null;

    const updateNavigationState = () => {
      rafId = null;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      setIsScrolled(scrollY > 48);

      const navEl = document.querySelector('.navbar');
      const navHeight = navEl ? navEl.getBoundingClientRect().height : 82;
      const triggerLine = navHeight + 120;

      // If scrolled to the very bottom of the page, highlight the last section
      const docHeight = document.documentElement.scrollHeight;
      if (window.innerHeight + scrollY >= docHeight - 6 && sectionIds.length > 0) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      // Check non-hero sections first so GSAP-pinned #home does not shadow sections below it
      let current = sectionIds[0] || 'home';
      for (let i = 1; i < sectionIds.length; i += 1) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= triggerLine) {
          current = id;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScrollOrResize = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateNavigationState);
      }
    };

    updateNavigationState();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [sectionIds]);

  return { activeId, isScrolled };
}
