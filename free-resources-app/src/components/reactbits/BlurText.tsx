import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';

export interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  animateBy?: 'words' | 'letters';
  direction?: 'top' | 'bottom';
  immediate?: boolean;
  as?: 'span' | 'p' | 'h2' | 'h3';
}

/**
 * Open-source React Bits BlurText pattern powered by `motion`.
 * SSR-safe: renders clean visible text immediately before client hydration
 * and honours `prefers-reduced-motion`.
 */
export function BlurText({
  text,
  className = '',
  delay = 45,
  animateBy = 'words',
  direction = 'top',
  immediate = false,
  as = 'span',
}: BlurTextProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(immediate);
  const [reducedMotion, setReducedMotion] = useState(false);

  const elements = useMemo(
    () => (animateBy === 'words' ? text.split(' ') : text.split('')),
    [text, animateBy]
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setReducedMotion(true);
      setInView(true);
      return;
    }

    if (immediate) {
      setInView(true);
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  const yOffset = direction === 'top' ? -10 : 10;
  const Tag = as;

  if (reducedMotion || typeof window === 'undefined') {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag ref={containerRef as never} className={className} style={{ display: 'inline-block' }}>
      {elements.map((segment, index) => (
        <motion.span
          key={`${segment}-${index}`}
          initial={immediate ? false : { filter: 'blur(6px)', opacity: 0.25, y: yOffset }}
          animate={
            inView
              ? { filter: 'blur(0px)', opacity: 1, y: 0 }
              : { filter: 'blur(6px)', opacity: 0.25, y: yOffset }
          }
          transition={{
            duration: 0.48,
            delay: (index * delay) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: 'inline-block', willChange: 'transform, filter, opacity' }}
        >
          {segment}
          {animateBy === 'words' && index < elements.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </Tag>
  );
}
