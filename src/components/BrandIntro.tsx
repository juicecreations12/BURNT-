import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {FoodImage} from './FoodImage';

gsap.registerPlugin(ScrollTrigger);

const BRAND_PILLARS = [
  {
    num: '01',
    title: 'Charred Edges',
    copy: 'Cast-iron smash pressure until the beef lace crisps and caramelises.',
  },
  {
    num: '02',
    title: 'Unapologetic Heat',
    copy: 'House-fermented hot glazes and cracked pepper emulsions with real kick.',
  },
  {
    num: '03',
    title: 'Zero Compromise',
    copy: 'Four tight recipes and an open builder. Nothing frozen, nothing tame.',
  },
];

export function BrandIntro() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.brand-intro-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#F3EBDD] text-[#111111] py-16 sm:py-24 border-b border-[#111111]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Asymmetric Left Statement */}
          <div className="lg:col-span-7 brand-intro-reveal">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#F4511E] font-bold">
              01 · Manifesto
            </p>
            <h2
              className="mt-3 font-display uppercase leading-[0.9] tracking-tight text-[#111111]"
              style={{fontSize: 'clamp(3rem, 6.5vw, 5.75rem)', textWrap: 'balance'}}
            >
              WE DON&apos;T DO{' '}
              <span className="inline-block bg-[#111111] text-[#DFFF35] px-3 py-0.5">
                ORDINARY.
              </span>
            </h2>
            <p className="mt-6 max-w-2xl text-lg sm:text-xl font-medium leading-relaxed text-[#111111]/90">
              BURNT. was born to wreck the sterile fast-food playbook. Every burger is built with
              high-heat sear, loud sauces, and visual tension that hits before the first bite.
            </p>

            {/* Editorial Pillars */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#111111]/20">
              {BRAND_PILLARS.map((pillar) => (
                <div key={pillar.num} className="space-y-2">
                  <div className="font-mono text-xs font-bold tracking-widest text-[#F4511E]">
                    {pillar.num}
                  </div>
                  <h3 className="font-display text-2xl uppercase tracking-wide text-[#111111]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#111111]/75">{pillar.copy}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Cropped Editorial Image Block */}
          <div className="lg:col-span-5 brand-intro-reveal">
            <div className="bg-[#111111] p-3 border border-[#111111]">
              <FoodImage assetKey="cravingMacro" className="aspect-[16/10] w-full" />
              <div className="mt-3 flex items-center justify-between px-1 pb-1 font-mono text-[11px] uppercase tracking-widest text-[#F3EBDD]">
                <span>SEAR TEMPERATURE: 260°C</span>
                <span className="text-[#DFFF35]">CONTROLLED CHAOS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
