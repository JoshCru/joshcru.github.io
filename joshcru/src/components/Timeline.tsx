import { useEffect, useRef } from 'react';
import type { Role } from '../data/experience';

interface TimelineProps {
  roles: Role[];
}

/**
 * A vertical timeline, newest at the top.
 *
 * Two scroll effects, both subtle:
 *  - Each role fades and slides in as it enters the screen (IntersectionObserver).
 *  - The line down the left fills in as you scroll past it, so it reads as moving
 *    back through time. Its length is the CSS variable --progress (0 to 1).
 *
 * Both are switched off for people who ask their system for reduced motion (see site.css).
 */
const Timeline = ({ roles }: TimelineProps) => {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    // Reveal each item once, the first time it's mostly on screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -15% 0px' }
    );
    list.querySelectorAll('.timeline__item').forEach((item) => observer.observe(item));

    // Fill the line up to the point 70% of the way down the screen.
    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const reach = window.innerHeight * 0.7 - rect.top;
      const progress = Math.min(Math.max(reach / rect.height, 0), 1);
      list.style.setProperty('--progress', progress.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [roles]);

  return (
    <ol className="timeline" ref={listRef}>
      {roles.map(({ title, org, place, dates, icon: Icon, points }) => (
        <li key={`${title}-${org}`} className="timeline__item">
          <span className="timeline__icon" aria-hidden="true">
            <Icon size={16} strokeWidth={1.75} />
          </span>
          <div className="timeline__head">
            <span className="timeline__title">{title}</span>
            <span className="timeline__dates">{dates}</span>
          </div>
          <div className="timeline__org">
            {org}
            {place && <span className="timeline__place"> · {place}</span>}
          </div>
          <ul className="timeline__points">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
};

export default Timeline;
