import {useEffect, useState} from 'react';
import {INTRO_LAYER_PHOTOS} from '../data/media';
import {createTransparentFoodCutout} from '../utils/cutout';

export type FoodCutoutKey = keyof typeof INTRO_LAYER_PHOTOS;
export type FoodCutoutMap = Partial<Record<FoodCutoutKey, string>>;

let sharedCutoutPromise: Promise<FoodCutoutMap> | null = null;

/**
 * Loads and caches transparent studio food photography cutouts for all burger layers once.
 */
export function loadAllFoodCutouts(): Promise<FoodCutoutMap> {
  if (sharedCutoutPromise) return sharedCutoutPromise;

  const entries = Object.entries(INTRO_LAYER_PHOTOS) as Array<
    [FoodCutoutKey, (typeof INTRO_LAYER_PHOTOS)[FoodCutoutKey]]
  >;

  sharedCutoutPromise = Promise.all(
    entries.map(async ([key, cfg]) => {
      const url = await createTransparentFoodCutout(cfg.src, {
        cropBottomRatio: 'cropBottomRatio' in cfg ? cfg.cropBottomRatio : undefined,
        removeInteriorPureWhite:
          'removeInteriorPureWhite' in cfg ? cfg.removeInteriorPureWhite : undefined,
        maxWidth: key === 'sauceSplatter' ? 760 : 560,
      });
      return [key, url] as const;
    }),
  ).then((results) => {
    const map: FoodCutoutMap = {};
    for (const [key, url] of results) {
      map[key] = url;
    }
    return map;
  });

  return sharedCutoutPromise;
}

export function useFoodCutouts() {
  const [cutouts, setCutouts] = useState<FoodCutoutMap>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    loadAllFoodCutouts()
      .then((map) => {
        if (!mounted) return;
        setCutouts(map);
        setReady(true);
      })
      .catch(() => {
        if (mounted) setReady(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return {cutouts, ready};
}

interface RealisticSauceLayerProps {
  sauceId: 'signature-sauce' | 'spicy-mayo' | 'bbq-sauce' | 'pepper-sauce';
  cutoutSrc?: string;
  className?: string;
}

const SAUCE_PHOTO_FILTER: Record<RealisticSauceLayerProps['sauceId'], string> = {
  'signature-sauce': 'saturate-110 contrast-[1.04]',
  'spicy-mayo': 'brightness-115 saturate-95 hue-rotate-[-10deg]',
  'bbq-sauce': 'brightness-[0.38] saturate-150 contrast-125 hue-rotate-[-8deg]',
  'pepper-sauce': 'brightness-[0.58] saturate-[0.22] contrast-125',
};

const SAUCE_LABELS: Record<RealisticSauceLayerProps['sauceId'], string> = {
  'signature-sauce': 'Flame-orange signature sauce',
  'spicy-mayo': 'Spicy chilli roasted garlic mayo',
  'bbq-sauce': 'Smoky charred molasses BBQ sauce',
  'pepper-sauce': 'Cracked black pepper sauce',
};

export function RealisticSauceLayer({
  sauceId,
  cutoutSrc,
  className = '',
}: RealisticSauceLayerProps) {
  if (cutoutSrc) {
    return (
      <img
        src={cutoutSrc}
        alt={SAUCE_LABELS[sauceId]}
        draggable={false}
        className={`w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_10px_16px_rgba(0,0,0,0.8)] [mask-image:radial-gradient(ellipse_96%_118%_at_50%_64%,black_58%,transparent_96%)] ${SAUCE_PHOTO_FILTER[sauceId]} ${className}`}
      />
    );
  }

  const palette =
    sauceId === 'signature-sauce'
      ? {top: '#FF8A50', mid: '#F4511E', deep: '#C6350B', shadow: '#7C1D04', spec: '#FFD2B8'}
      : sauceId === 'spicy-mayo'
        ? {top: '#FFB184', mid: '#FF7043', deep: '#D84315', shadow: '#872409', spec: '#FFE6D6'}
        : sauceId === 'bbq-sauce'
          ? {top: '#8D3B23', mid: '#581E0E', deep: '#360F05', shadow: '#1E0602', spec: '#C97B63'}
          : {top: '#6B625B', mid: '#453E39', deep: '#2B2622', shadow: '#181412', spec: '#A69D95'};

  const gradId = `sauce-grad-${sauceId}`;

  return (
    <svg
      viewBox="0 0 340 48"
      aria-hidden="true"
      className={`w-full h-auto drop-shadow-[0_10px_16px_rgba(0,0,0,0.75)] ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.top} />
          <stop offset="42%" stopColor={palette.mid} />
          <stop offset="85%" stopColor={palette.deep} />
          <stop offset="100%" stopColor={palette.shadow} />
        </linearGradient>
      </defs>
      <path
        d="M24 14 C56 6, 94 20, 128 11 C164 4, 200 22, 236 12 C268 5, 298 18, 318 13 C324 18, 316 26, 298 25 C284 24, 280 42, 271 42 C262 42, 260 25, 244 24 C222 23, 204 28, 186 27 C174 26, 170 46, 161 46 C152 46, 150 28, 134 26 C112 24, 96 29, 82 28 C72 28, 70 39, 62 39 C55 39, 52 26, 36 25 C22 24, 18 19, 24 14 Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}
