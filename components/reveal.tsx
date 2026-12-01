'use client';

import { useEffect } from 'react';

export function Reveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || !('animate' in Element.prototype)) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (!motion.matches) {
          entry.target.animate([
            { opacity: 0.65, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ], { duration: 460, easing: 'cubic-bezier(.22,.61,.36,1)' });
        }
      }
    }, { threshold: 0.12 });

    for (const element of document.querySelectorAll('[data-reveal]')) {
      if (element.getBoundingClientRect().top > window.innerHeight) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return null;
}
