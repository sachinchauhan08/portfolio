'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { cn } from '@/lib/utils';

/**
 * Responsive H3 heading styled with Tailwind CSS that animates each letter
 * by fading in, sliding up, and clearing blur via GSAP.
 */
export default function AnimatedHeading3({
  children,
  text,
  className = '',
  delay = 0,
  stagger = 0.028,
  duration = 0.65,
  triggerOnScroll = true,
  ...props
}) {
  const headingRef = useRef(null);
  const content = typeof children === 'string' ? children : (text ?? '');
  const words = content.split(' ');

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const letters = el.querySelectorAll('[data-letter]');
    if (!letters.length) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      gsap.set(letters, { opacity: 1, y: 0, filter: 'blur(0px)' });
      return;
    }

    const ctx = gsap.context(() => {
      const animationVars = {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration,
        delay,
        stagger,
        ease: 'power3.out',
        clearProps: 'transform,filter,willChange',
      };

      if (triggerOnScroll) {
        animationVars.scrollTrigger = {
          trigger: el,
          start: 'top 88%',
          once: true,
        };
      }

      gsap.fromTo(
        letters,
        {
          opacity: 0,
          y: '0.45em',
          filter: 'blur(8px)',
        },
        animationVars
      );
    }, headingRef);

    return () => ctx.revert();
  }, [content, delay, stagger, duration, triggerOnScroll]);

  return (
    <h3
      ref={headingRef}
      aria-label={content}
      className={cn(
        'text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight text-foreground transition-colors duration-300 ease-out',
        className
      )}
      {...props}
    >
      {words.map((word, wordIdx) => (
        <span
          key={`${word}-${wordIdx}`}
          aria-hidden="true"
          className="inline-block whitespace-nowrap"
        >
          {Array.from(word).map((char, charIdx) => (
            <span
              key={`${char}-${charIdx}`}
              data-letter=""
              className="inline-block will-change-[transform,opacity,filter]"
            >
              {char}
            </span>
          ))}
          {wordIdx < words.length - 1 ? '\u00A0' : null}
        </span>
      ))}
    </h3>
  );
}
