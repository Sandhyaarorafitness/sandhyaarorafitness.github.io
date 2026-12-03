import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

export interface SplitTextProps {
  text: string;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  staggerMs?: number;
  immediate?: boolean;
}

/**
 * Open-source React Bits SplitText pattern built with GSAP + @gsap/react.
 * Splits at word granularity on client mount with full SSR HTML visibility.
 */
export function SplitText({
  text,
  className = '',
  tag = 'h2',
  staggerMs = 28,
  immediate = false,
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [isClient, setIsClient] = useState(false);

  const words = useMemo(() => text.split(' '), [text]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useGSAP(
    () => {
      if (typeof window === 'undefined' || !isClient || !containerRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.registerPlugin(ScrollTrigger);
      const targets = containerRef.current.querySelectorAll<HTMLElement>('.rb-split-word');
      if (!targets.length) return;

      if (immediate) {
        gsap.from(targets, {
          y: 12,
          opacity: 0.72,
          duration: 0.55,
          stagger: staggerMs / 1000,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      } else {
        gsap.from(targets, {
          y: 14,
          opacity: 0.65,
          duration: 0.52,
          stagger: staggerMs / 1000,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 90%',
            once: true,
          },
        });
      }
    },
    { scope: containerRef, dependencies: [isClient, text] }
  );

  const Tag = tag;

  return (
    <Tag ref={containerRef as never} className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="rb-split-word"
          style={{ display: 'inline-block' }}
          aria-hidden="true"
        >
          {word}
          {idx < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
}
