import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { TAGLINE_SEGMENTS } from '../data/medwiseData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Editorial Tagline Reveal Section (GSAP ScrollTrigger scrub)
 * Phrases transition smoothly from muted 24% ink to full #111312 ink in reading order.
 * Under prefers-reduced-motion, renders immediately at full opacity.
 */
export function TaglineRevealSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
          allowMotion: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const reduce = context.conditions?.reduceMotion;
          if (reduce) {
            gsap.set('.tagline-phrase', { opacity: 1 });
            return;
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              end: 'bottom 58%',
              scrub: 0.6,
            },
          });

          tl.fromTo(
            '.tagline-phrase',
            { opacity: 0.24 },
            {
              opacity: 1,
              stagger: 0.16,
              ease: 'power2.out',
              duration: 0.6,
            },
          );
        },
      );

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="为什么要做药懂你"
      className="bg-[#F2F4F2] border-y border-[#E2E6E3] py-24 md:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="max-w-[820px]">
          <p className="heading-3 md:heading-2 text-[#111312] leading-[1.42] md:leading-[1.36]">
            {TAGLINE_SEGMENTS.map((segment, index) => (
              <span
                key={index}
                className="tagline-phrase inline"
                style={{ willChange: 'opacity' }}
              >
                {segment}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
