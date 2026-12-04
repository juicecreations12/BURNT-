import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ArrowDownRight, Flame, Play} from 'lucide-react';
import {FoodImage} from './FoodImage';

interface HeroProps {
  onReplayIntro: () => void;
}

export function Hero({onReplayIntro}: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative pt-20 sm:pt-24 bg-[#111111] burnt-grain overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 pb-8 sm:pb-10 lg:pb-12">
        {/* Top Metadata Strip */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/15">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#F3EBDD]/70">
            <span className="text-[#F4511E] font-bold">BURNT. KITCHEN CONCEPT</span>
            <span aria-hidden="true">/</span>
            <span>JUICE CREATION PORTFOLIO</span>
          </div>
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#DFFF35] hover:text-[#F3EBDD] transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Replay Intro</span>
          </button>
        </div>

        {/* Asymmetric Editorial Hero Grid */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Typographic Column */}
          <div className="lg:col-span-6 relative z-10">
            <h1
              className="hero-stagger font-display uppercase leading-[0.88] tracking-tight text-[#F3EBDD]"
              style={{fontSize: 'clamp(4rem, 9.5vw, 8.25rem)'}}
            >
              NOT YOUR
              <br />
              <span className="text-[#F4511E]">AVERAGE</span>
              <br />
              BITE<span className="text-[#DFFF35]">.</span>
            </h1>

            <div className="hero-stagger mt-6 sm:mt-8 max-w-md">
              <div className="h-1 w-20 bg-[#DFFF35] mb-5" aria-hidden="true" />
              <p className="text-lg sm:text-xl font-medium text-[#F3EBDD] leading-relaxed">
                Bold food. Loud personality. No apologies.
              </p>
              <p className="mt-2 text-sm sm:text-base text-[#F3EBDD]/70 leading-relaxed">
                Charred dry-aged smash patties, unapologetic heat, and toasted butter brioche built
                for people who refuse boring fast food.
              </p>
            </div>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="inline-flex items-center gap-3 px-6 py-4 bg-[#F4511E] text-[#111111] font-display text-xl sm:text-2xl tracking-wide uppercase hover:bg-[#DFFF35] transition-colors whitespace-nowrap shrink-0"
              >
                <span>EXPLORE THE MENU</span>
                <ArrowDownRight className="w-5 h-5" aria-hidden="true" />
              </a>

              <a
                href="#builder"
                className="inline-flex items-center gap-3 px-6 py-4 border border-[#F3EBDD]/35 text-[#F3EBDD] font-display text-xl sm:text-2xl tracking-wide uppercase hover:border-[#DFFF35] hover:text-[#DFFF35] transition-colors whitespace-nowrap shrink-0"
              >
                <span>BUILD YOUR BURGER</span>
              </a>
            </div>
          </div>

          {/* Right Photographic Centerpiece */}
          <div className="lg:col-span-6 relative hero-stagger">
            <div className="relative border border-white/15 bg-[#181818] p-2 sm:p-3">
              {/* Editorial Corner Framing Marks */}
              <span
                aria-hidden="true"
                className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-[#DFFF35]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-[#F4511E]"
              />

              <FoodImage
                assetKey="heroBurger"
                eager
                className="aspect-[4/3] w-full"
                imgClassName="transition-transform duration-700 hover:scale-[1.03]"
              />

              <div className="mt-3 flex items-center justify-between gap-4 px-1 pb-1 font-mono text-[11px] uppercase tracking-widest text-[#F3EBDD]/75">
                <span className="inline-flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-[#F4511E]" aria-hidden="true" />
                  <span>Double Smash · Flame Signature</span>
                </span>
                <span className="text-[#DFFF35]">01 / HERO STACK</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic Flame-Orange Marquee Strip */}
      <div className="bg-[#F4511E] text-[#111111] border-y border-[#111111] overflow-hidden py-3">
        <div className="animate-burnt-marquee font-display text-xl sm:text-2xl uppercase tracking-wider whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8" aria-hidden={dup === 1}>
              <span>NOT MADE TO BEHAVE</span>
              <span className="text-[#DFFF35]">■</span>
              <span>BOLD FOOD. LOUD PERSONALITY</span>
              <span className="text-[#111111]">■</span>
              <span>DOUBLE SMASH SEAR</span>
              <span className="text-[#DFFF35]">■</span>
              <span>EXPERIMENTAL BURGER LAB</span>
              <span className="text-[#111111]">■</span>
              <span>JUICE CREATION CONCEPT</span>
              <span className="text-[#DFFF35]">■</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
