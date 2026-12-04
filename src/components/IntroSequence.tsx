import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {BurgerLayerType, BurgerLayerVisual} from './BurgerLayerVisual';
import {
  FoodCutoutKey,
  RealisticSauceLayer,
  useFoodCutouts,
} from './RealisticBurgerLayers';

interface IntroLayerSpec {
  id: string;
  label: string;
  fallbackLayerType: BurgerLayerType;
  photoKey: FoodCutoutKey;
  explodedY: number;
  assembledY: number;
  widthClass: string;
}

const INTRO_BURGER_LAYERS: IntroLayerSpec[] = [
  {
    id: 'top-bun',
    label: 'Toasted sesame brioche top bun',
    fallbackLayerType: 'top-bun-sesame',
    photoKey: 'topBun',
    explodedY: -196,
    assembledY: -74,
    widthClass: 'w-48 sm:w-60',
  },
  {
    id: 'signature-sauce',
    label: 'Flame-orange signature sauce',
    fallbackLayerType: 'signature-sauce',
    photoKey: 'signatureSauce',
    explodedY: -110,
    assembledY: -40,
    widthClass: 'w-44 sm:w-54',
  },
  {
    id: 'tomato-pickles',
    label: 'Ripe tomato slices and dill pickles',
    fallbackLayerType: 'tomato-pickles',
    photoKey: 'tomatoPickles',
    explodedY: -56,
    assembledY: -18,
    widthClass: 'w-44 sm:w-56',
  },
  {
    id: 'lettuce',
    label: 'Crisp green leaf lettuce',
    fallbackLayerType: 'lettuce',
    photoKey: 'lettuce',
    explodedY: 4,
    assembledY: 0,
    widthClass: 'w-48 sm:w-60',
  },
  {
    id: 'cheese',
    label: 'Melted aged cheddar',
    fallbackLayerType: 'cheddar',
    photoKey: 'cheddar',
    explodedY: 62,
    assembledY: 18,
    widthClass: 'w-48 sm:w-60',
  },
  {
    id: 'patty',
    label: 'Charred smash beef patty',
    fallbackLayerType: 'beef-patty',
    photoKey: 'beefPatty',
    explodedY: 120,
    assembledY: 38,
    widthClass: 'w-48 sm:w-60',
  },
  {
    id: 'bottom-bun',
    label: 'Toasted golden brioche bottom bun',
    fallbackLayerType: 'bottom-bun-brioche',
    photoKey: 'bottomBun',
    explodedY: 178,
    assembledY: 66,
    widthClass: 'w-48 sm:w-60',
  },
];

interface IntroSequenceProps {
  isOpen: boolean;
  onComplete: () => void;
}

export function IntroSequence({isOpen, onComplete}: IntroSequenceProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const splatterRef = useRef<HTMLDivElement | null>(null);
  const studioGlowRef = useRef<HTMLDivElement | null>(null);
  const burgerStageRef = useRef<HTMLDivElement | null>(null);
  const layerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const brandRevealRef = useRef<HTMLDivElement | null>(null);
  const taglineRef = useRef<HTMLParagraphElement | null>(null);
  const underlineRef = useRef<HTMLSpanElement | null>(null);

  const {cutouts, ready: cutoutsReady} = useFoodCutouts();

  useEffect(() => {
    if (!isOpen || !cutoutsReady) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleEscape);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(onComplete, 900);
      return () => {
        window.clearTimeout(quickTimer);
        window.removeEventListener('keydown', handleEscape);
      };
    }

    // Safety fail-safe so intro never blocks the site indefinitely
    const failsafeTimer = window.setTimeout(onComplete, 8500);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      const layersBottomToTop = [...layerRefs.current].reverse();

      gsap.set(splatterRef.current, {scale: 0.14, opacity: 0, rotation: -12});
      gsap.set(studioGlowRef.current, {opacity: 0, scale: 0.7});
      gsap.set(brandRevealRef.current, {opacity: 0, y: 24});
      gsap.set(taglineRef.current, {opacity: 0, y: 12});
      gsap.set(underlineRef.current, {scaleX: 0, transformOrigin: 'left center'});

      INTRO_BURGER_LAYERS.forEach((spec, idx) => {
        const el = layerRefs.current[idx];
        if (el) {
          gsap.set(el, {
            y: spec.explodedY + 75,
            opacity: 0,
            scale: 0.92,
          });
        }
      });

      // SCENE 01 — REALISTIC SAUCE SPLATTER (0.0s -> 1.15s)
      tl.to(splatterRef.current, {
        scale: 1.08,
        opacity: 1,
        rotation: 4,
        duration: 0.48,
        ease: 'expo.out',
      })
        .to(
          splatterRef.current,
          {
            scale: 1.65,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
          },
          0.55,
        )
        .to(
          studioGlowRef.current,
          {
            opacity: 1,
            scale: 1,
            duration: 0.7,
            ease: 'power2.out',
          },
          0.6,
        );

      // SCENE 02 — PHOTOREALISTIC INGREDIENT EMERGENCE (Exploded 7-layer vertical stack)
      layersBottomToTop.forEach((el, reverseIdx) => {
        const originalIdx = INTRO_BURGER_LAYERS.length - 1 - reverseIdx;
        const spec = INTRO_BURGER_LAYERS[originalIdx];
        if (!el) return;
        tl.to(
          el,
          {
            y: spec.explodedY,
            opacity: 1,
            scale: 1,
            duration: 0.44,
            ease: 'power3.out',
          },
          0.95 + reverseIdx * 0.16,
        );
      });

      // Hold clean exploded stack briefly, then assemble
      const assemblyStart = 2.65;

      // SCENE 03 — THE ASSEMBLY (Top bun descends & all layers lock onto central axis)
      INTRO_BURGER_LAYERS.forEach((spec, idx) => {
        const el = layerRefs.current[idx];
        if (!el) return;
        tl.to(
          el,
          {
            y: spec.assembledY,
            duration: 0.56,
            ease: idx === 0 ? 'bounce.out' : 'power4.inOut',
          },
          assemblyStart + (idx === 0 ? 0.08 : 0),
        );
      });

      tl.to(
        burgerStageRef.current,
        {
          scale: 1.04,
          duration: 0.14,
          yoyo: true,
          repeat: 1,
          ease: 'power2.out',
        },
        assemblyStart + 0.48,
      );

      // SCENE 04 — BRAND REVELATION (3.55s -> 5.4s)
      tl.to(
        burgerStageRef.current,
        {
          y: -62,
          scale: 0.92,
          duration: 0.45,
          ease: 'power3.out',
        },
        3.55,
      )
        .to(
          brandRevealRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            ease: 'power3.out',
          },
          3.72,
        )
        .to(
          taglineRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.3,
            ease: 'power2.out',
          },
          3.86,
        )
        .to(
          underlineRef.current,
          {
            scaleX: 1,
            duration: 0.32,
            ease: 'power3.out',
          },
          4.0,
        );

      // SCENE 05 — TRANSITION INTO WEBSITE (5.55s -> 6.2s)
      tl.to(
        rootRef.current,
        {
          yPercent: -100,
          duration: 0.65,
          ease: 'power4.inOut',
        },
        5.55,
      );
    }, rootRef);

    return () => {
      window.clearTimeout(failsafeTimer);
      window.removeEventListener('keydown', handleEscape);
      ctx.revert();
    };
  }, [isOpen, cutoutsReady, onComplete]);

  if (!isOpen) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="BURNT. brand opening animation"
      data-testid="intro-sequence"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#111111] text-[#F3EBDD]"
    >
      {/* Subtle Studio Ember Rim Light behind the burger stack */}
      <div
        ref={studioGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(244,81,30,0.22)_0%,rgba(244,81,30,0.06)_44%,transparent_72%)]"
      />

      {/* SCENE 01: Real Studio High-Speed Flame-Orange Sauce Splatter */}
      <div
        ref={splatterRef}
        aria-hidden="true"
        className="pointer-events-none absolute flex items-center justify-center w-[112vw] max-w-[760px] opacity-0"
      >
        {cutoutsReady && cutouts.sauceSplatter && (
          <img
            src={cutouts.sauceSplatter}
            alt=""
            draggable={false}
            className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_24px_36px_rgba(0,0,0,0.85)]"
          />
        )}
      </div>

      {/* SCENE 02 & 03: Central-Axis Photorealistic Exploded & Assembled Burger Stack */}
      <div
        ref={burgerStageRef}
        className="relative flex flex-col items-center justify-center w-full h-[390px]"
      >
        {cutoutsReady &&
          INTRO_BURGER_LAYERS.map((layer, index) => {
            const cutoutSrc = cutouts[layer.photoKey];
            return (
              <div
                key={layer.id}
                ref={(el) => {
                  layerRefs.current[index] = el;
                }}
                style={{zIndex: INTRO_BURGER_LAYERS.length - index}}
                className={`absolute left-1/2 -translate-x-1/2 flex items-center justify-center opacity-0 ${layer.widthClass}`}
              >
                {layer.id === 'signature-sauce' ? (
                  <RealisticSauceLayer
                    sauceId="signature-sauce"
                    cutoutSrc={cutoutSrc}
                  />
                ) : cutoutSrc ? (
                  <img
                    src={cutoutSrc}
                    alt={layer.label}
                    draggable={false}
                    className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_16px_24px_rgba(0,0,0,0.85)]"
                  />
                ) : (
                  <BurgerLayerVisual type={layer.fallbackLayerType} label={layer.label} />
                )}
              </div>
            );
          })}
      </div>

      {/* SCENE 04: Brand Revelation */}
      <div
        ref={brandRevealRef}
        className="relative z-20 mt-4 flex flex-col items-center text-center px-6"
      >
        <div className="font-display text-6xl sm:text-8xl tracking-tight leading-none text-[#F4511E]">
          BURNT<span className="text-[#F3EBDD]">.</span>
        </div>
        <p
          ref={taglineRef}
          className="mt-3 font-mono text-xs sm:text-sm uppercase tracking-[0.26em] text-[#F3EBDD]"
        >
          NOT MADE TO BEHAVE.
        </p>
        <span
          ref={underlineRef}
          aria-hidden="true"
          className="mt-2 block h-1 w-40 bg-[#DFFF35]"
        />
      </div>

      {/* Skip Intro Control */}
      <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 z-30">
        <button
          type="button"
          onClick={onComplete}
          className="px-4 py-2.5 border border-[#F3EBDD]/30 bg-[#111111]/90 text-[#F3EBDD] font-mono text-xs uppercase tracking-widest hover:border-[#DFFF35] hover:text-[#DFFF35] transition-colors cursor-pointer"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
