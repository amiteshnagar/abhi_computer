import { useEffect, useRef } from 'react';

/** Observes `.rv` elements inside the returned ref and adds `.in` on intersection. */
export function useScrollReveal() {
  const ref = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !ref.current) return;

    if (!('IntersectionObserver' in window)) {
      ref.current.querySelectorAll('.rv').forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const items = ref.current.querySelectorAll('.rv');
    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return ref;
}
