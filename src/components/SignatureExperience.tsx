import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {FoodImage} from './FoodImage';

gsap.registerPlugin(ScrollTrigger);

export function SignatureExperience() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.crave-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="scroll-mt-20 bg-[#0B0B0B] text-[#F3EBDD] py-16 sm:py-24 border-y border-white/10"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10">
          <div className="lg:col-span-8 crave-reveal">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#DFFF35]">
              03 · Food Craft
            </p>
            <h2
              className="mt-2 font-display uppercase leading-[0.88] tracking-tight"
              style={{fontSize: 'clamp(3.25rem, 6.8vw, 6rem)', textWrap: 'balance'}}
            >
              BUILT TO BE <span className="text-[#F4511E]">CRAVED.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 crave-reveal">
            <p className="text-sm sm:text-base text-[#F3EBDD]/75 leading-relaxed">
              Every detail is pushed for contrast: blistered lacy beef crust, slow-melted aged
              cheddar, crisp skin-on fries, and loud house emulsions.
            </p>
          </div>
        </div>

        {/* Asymmetrical Photographic Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 crave-reveal relative border border-white/15 bg-[#151515]">
            <FoodImage
              assetKey="cravingMacro"
              className="aspect-[16/9] lg:h-full w-full"
              imgClassName="transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 bg-[#111111]/90 border border-white/15 px-4 py-2.5">
              <span className="font-display text-xl uppercase tracking-wide text-[#F3EBDD]">
                Lacy Crust &amp; Bubbling Cheddar
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#DFFF35]">
                Macro Texture Study
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6 crave-reveal">
            <div className="border border-white/15 bg-[#151515] p-3">
              <FoodImage assetKey="noMercy" className="aspect-[4/3] w-full" />
              <div className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-[#F3EBDD]/70">
                <span>Fresh Jalapeño &amp; Cracked Pepper</span>
                <span className="text-[#F4511E]">04</span>
              </div>
            </div>

            <div className="flex-1 bg-[#F4511E] text-[#111111] p-6 flex flex-col justify-between">
              <div className="font-mono text-xs font-bold uppercase tracking-widest">
                Kitchen Rule
              </div>
              <p className="mt-4 font-display text-3xl sm:text-4xl uppercase leading-[0.95]">
                IF IT DOESN&apos;T DRIP, IT DOESN&apos;T SHIP.
              </p>
              <a
                href="#builder"
                className="mt-6 inline-flex items-center font-mono text-xs font-bold uppercase tracking-widest underline underline-offset-4 hover:text-[#F3EBDD] transition-colors"
              >
                Stack Your Own Layer by Layer →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
