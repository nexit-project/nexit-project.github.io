import React, {useEffect, useRef, useState} from 'react';

// Marks an element "wait" while it is below the screen and "in" once it arrives.
// The styles for both states are in src/css/motion.css. Without scripts, or with
// reduced motion, the content is simply visible.
export default function Motion({as: Tag = 'div', children, ...props}) {
  const ref = useRef(null);
  const [state, setState] = useState(undefined);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (ref.current.getBoundingClientRect().top < innerHeight * 0.85) {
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
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} data-motion={state} {...props}>
      {children}
    </Tag>
  );
}
