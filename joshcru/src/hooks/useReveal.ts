import { useEffect, type RefObject } from 'react';

/**
 * Adds `is-visible` to every `.reveal` element inside `root` the first time it
 * scrolls into view. The CSS decides what the reveal looks like.
 */
export const useReveal = (root: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const container = root.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px' }
    );

    container.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [root]);
};
