import React, {useEffect, useRef, useState, type HTMLAttributes} from 'react';

type Props = HTMLAttributes<HTMLElement> & {as?: 'div' | 'section' | 'ol'};

// Marks an element "wait" while it is below the screen and "in" once it arrives.
// The styles for both states are in src/css/motion.css. Without scripts, or with
// reduced motion, the content is simply visible.
export default function Motion({as = 'div', children, ...props}: Props) {
  // All allowed tags take the same props, so one element type is enough for the checker.
  const Tag = as as 'div';
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'wait' | 'in'>();

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (el.getBoundingClientRect().top < innerHeight * 0.85) {
      setState('in');
      return undefined;
    }
    setState('wait');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('in');
          observer.disconnect();
        }
      },
      {rootMargin: '0px 0px -15% 0px'},
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} data-motion={state} {...props}>
      {children}
    </Tag>
  );
}
