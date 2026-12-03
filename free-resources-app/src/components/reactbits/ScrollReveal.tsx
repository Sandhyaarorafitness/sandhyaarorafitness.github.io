import { type ReactNode, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  yOffset?: number;
  delay?: number;
  id?: string;
  ariaLabelledBy?: string;
}

/**
 * Open-source React Bits ScrollReveal container driven by GSAP ScrollTrigger.
 * Never sets `opacity: 0` during SSR or reduced-motion so Googlebot and all visitors
 * always read full content even before scroll triggers fire.
 */
export function ScrollReveal({
  children,
  className = '',
  yOffset = 18,
  delay = 0,
  id,
  ariaLabelledBy,
}: ScrollRevealProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  useGSAP(
    () => {
      if (typeof window === 'undefined' || !ready || !sectionRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.registerPlugin(ScrollTrigger);
      gsap.from(sectionRef.current, {
        y: yOffset,
        opacity: 0.85,
        duration: 0.65,
        delay,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 92%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [ready] }
  );

  return (
    <div ref={sectionRef} id={id} aria-labelledby={ariaLabelledBy} className={className}>
      {children}
    </div>
  );
}
