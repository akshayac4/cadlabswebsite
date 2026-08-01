import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollMotion() {
  const location = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer;
    let frameId = 0;

    const setScrollVar = () => {
      root.style.setProperty('--scroll-y', `${window.scrollY || 0}`);
      root.classList.toggle('page-scrolled', (window.scrollY || 0) > 4);
      frameId = 0;
    };

    const requestScrollUpdate = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(setScrollVar);
      }
    };

    const setupReveal = () => {
      const revealItems = Array.from(document.querySelectorAll('.reveal'));

      revealItems.forEach((item, index) => {
        item.classList.add('motion-reveal');
        item.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 60}ms`);
      });

      if (reduceMotionQuery.matches) {
        revealItems.forEach((item) => item.classList.add('motion-visible'));
        return;
      }

      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('motion-visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.14
      });

      revealItems.forEach((item) => observer.observe(item));
    };

    const applyMotionPreference = () => {
      root.classList.toggle('motion-reduced', reduceMotionQuery.matches);
      root.classList.toggle('motion-active', !reduceMotionQuery.matches);
    };

    applyMotionPreference();
    setupReveal();
    setScrollVar();

    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    reduceMotionQuery.addEventListener('change', applyMotionPreference);

    return () => {
      window.removeEventListener('scroll', requestScrollUpdate);
      reduceMotionQuery.removeEventListener('change', applyMotionPreference);
      if (observer) observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [location.pathname]);

  return null;
}
