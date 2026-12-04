import {CustomBurgerConfig} from '../types/burnt';
import type {BurgerLayerType} from '../components/BurgerLayerVisual';
import type {FoodCutoutKey} from '../components/RealisticBurgerLayers';

export type BuilderSauceId = 'signature-sauce' | 'spicy-mayo' | 'bbq-sauce' | 'pepper-sauce';

export interface BuilderLayerSpec {
  key: string;
  label: string;
  fallbackType: BurgerLayerType;
  photoKey?: FoodCutoutKey;
  sauceId?: BuilderSauceId;
  isDoubleBeef?: boolean;
  isFlippedVertical?: boolean;
  isFlippedHorizontal?: boolean;
  filterClass?: string;
  transformClass?: string;
  widthClass: string;
  assembledOverlapClass: string;
  explodedGapClass: string;
}

const TOPPING_LAYER_ORDER = [
  'bacon',
  'caramelised-onions',
  'jalapenos',
  'pickles',
  'tomato',
  'lettuce',
] as const;

const SAUCE_IDS: readonly string[] = [
  'signature-sauce',
  'spicy-mayo',
  'bbq-sauce',
  'pepper-sauce',
];

function isBuilderSauceId(id: string): id is BuilderSauceId {
  return SAUCE_IDS.includes(id);
}

/**
 * Builds the ordered top-to-bottom realistic layer stack along a central axis
 * for the interactive Burger Builder preview.
 */
export function buildBurgerLayerStack(config: CustomBurgerConfig): BuilderLayerSpec[] {
  const layers: BuilderLayerSpec[] = [];

  // 1. Top Bun
  if (config.bunId === 'lettuce-wrap') {
    layers.push({
      key: 'top-bun-lettuce-wrap',
      label: 'Top Lettuce Wrap',
      fallbackType: 'top-bun-lettuce',
      photoKey: 'lettuce',
      widthClass: 'w-48 sm:w-56',
      assembledOverlapClass: '-mb-5',
      explodedGapClass: 'my-0.5',
    });
  } else {
    layers.push({
      key: `top-bun-${config.bunId}`,
      label: config.bunId === 'brioche' ? 'Brioche Top Bun' : 'Sesame Top Bun',
      fallbackType: config.bunId === 'sesame' ? 'top-bun-sesame' : 'top-bun-brioche',
      photoKey: 'topBun',
      filterClass:
        config.bunId === 'brioche' ? 'brightness-105 saturate-110 contrast-[1.03]' : undefined,
      widthClass: 'w-48 sm:w-56',
      assembledOverlapClass: '-mb-4',
      explodedGapClass: 'my-0.5',
    });
  }

  // 2. Sauces (draping right below top bun rim)
  config.sauceIds.forEach((sauceId, idx) => {
    const validSauce: BuilderSauceId = isBuilderSauceId(sauceId)
      ? sauceId
      : 'signature-sauce';
    layers.push({
      key: `sauce-${sauceId}`,
      label: sauceId,
      fallbackType: validSauce,
      sauceId: validSauce,
      isFlippedHorizontal: idx % 2 === 1,
      widthClass: 'w-40 sm:w-48',
      assembledOverlapClass: '-my-3',
      explodedGapClass: 'my-0.5',
    });
  });

  // 3. Toppings (supporting 2x Extra portions with subtle natural offsets)
  TOPPING_LAYER_ORDER.forEach((tId) => {
    if (!config.toppingIds.includes(tId)) return;

    const pushTopping = (isExtra: boolean) => {
      const key = isExtra ? `top-${tId}-extra` : `top-${tId}`;
      const label = isExtra ? `Extra ${tId}` : tId;

      if (tId === 'bacon') {
        layers.push({
          key,
          label,
          fallbackType: 'bacon',
          photoKey: 'bacon',
          isFlippedHorizontal: isExtra,
          transformClass: isExtra ? 'rotate-2 translate-x-1.5 scale-y-[0.86]' : '-rotate-1 scale-y-[0.86]',
          widthClass: 'w-44 sm:w-52',
          assembledOverlapClass: '-my-5',
          explodedGapClass: 'my-0.5',
        });
      } else if (tId === 'caramelised-onions') {
        layers.push({
          key,
          label,
          fallbackType: 'caramelised-onions',
          photoKey: 'caramelisedOnions',
          isFlippedHorizontal: isExtra,
          transformClass: isExtra ? '-translate-x-1.5 scale-y-[0.68]' : 'scale-y-[0.68]',
          widthClass: 'w-42 sm:w-50',
          assembledOverlapClass: '-my-5',
          explodedGapClass: 'my-0.5',
        });
      } else if (tId === 'jalapenos') {
        layers.push({
          key,
          label,
          fallbackType: 'jalapenos',
          photoKey: 'jalapenos',
          isFlippedHorizontal: isExtra,
          transformClass: isExtra
            ? 'scale-y-[0.54] translate-x-1.5'
            : 'scale-y-[0.54]',
          widthClass: 'w-42 sm:w-48',
          assembledOverlapClass: '-my-5',
          explodedGapClass: 'my-0.5',
        });
      } else if (tId === 'pickles') {
        layers.push({
          key,
          label,
          fallbackType: 'pickles',
          photoKey: 'pickles',
          isFlippedHorizontal: isExtra,
          transformClass: isExtra ? '-translate-x-1 scale-y-[0.85]' : 'scale-y-[0.85]',
          widthClass: 'w-42 sm:w-48',
          assembledOverlapClass: '-my-4',
          explodedGapClass: 'my-0.5',
        });
      } else if (tId === 'tomato') {
        layers.push({
          key,
          label,
          fallbackType: 'tomato',
          photoKey: 'tomato',
          isFlippedHorizontal: isExtra,
          transformClass: isExtra ? 'translate-x-1 scale-y-[0.88]' : 'scale-y-[0.88]',
          widthClass: 'w-44 sm:w-52',
          assembledOverlapClass: '-my-4',
          explodedGapClass: 'my-0.5',
        });
      } else {
        layers.push({
          key,
          label,
          fallbackType: 'lettuce',
          photoKey: 'lettuce',
          isFlippedHorizontal: isExtra,
          transformClass: isExtra ? '-translate-x-1' : undefined,
          widthClass: 'w-48 sm:w-56',
          assembledOverlapClass: '-my-5',
          explodedGapClass: 'my-0.5',
        });
      }
    };

    pushTopping(false);
    if (config.extraToppingIds.includes(tId)) {
      pushTopping(true);
    }
  });

  // 4. Melted Cheese
  if (config.cheeseId === 'cheddar') {
    layers.push({
      key: 'cheese-cheddar',
      label: 'Melted Cheddar',
      fallbackType: 'cheddar',
      photoKey: 'cheddar',
      widthClass: 'w-48 sm:w-56',
      assembledOverlapClass: '-my-5',
      explodedGapClass: 'my-0.5',
    });
  } else if (config.cheeseId === 'american') {
    layers.push({
      key: 'cheese-american',
      label: 'American Cheese',
      fallbackType: 'american-cheese',
      photoKey: 'cheddar',
      filterClass: 'brightness-115 saturate-95 hue-rotate-[12deg]',
      widthClass: 'w-48 sm:w-56',
      assembledOverlapClass: '-my-5',
      explodedGapClass: 'my-0.5',
    });
  }

  // 5. Patty
  if (config.pattyId === 'crispy-chicken') {
    layers.push({
      key: 'patty-crispy-chicken',
      label: 'Crispy Buttermilk Chicken',
      fallbackType: 'crispy-chicken',
      photoKey: 'crispyChicken',
      widthClass: 'w-48 sm:w-56',
      assembledOverlapClass: '-my-4',
      explodedGapClass: 'my-0.5',
    });
  } else if (config.pattyId === 'double-beef') {
    layers.push({
      key: 'patty-double-beef',
      label: 'Double Smash Beef Patties',
      fallbackType: 'double-beef-patty',
      photoKey: 'beefPatty',
      isDoubleBeef: true,
      widthClass: 'w-48 sm:w-56',
      assembledOverlapClass: '-my-4',
      explodedGapClass: 'my-0.5',
    });
  } else {
    layers.push({
      key: 'patty-single-beef',
      label: 'Single Smash Beef Patty',
      fallbackType: 'beef-patty',
      photoKey: 'beefPatty',
      widthClass: 'w-48 sm:w-56',
      assembledOverlapClass: '-my-4',
      explodedGapClass: 'my-0.5',
    });
  }

  // 6. Bottom Bun
  if (config.bunId === 'lettuce-wrap') {
    layers.push({
      key: 'bottom-bun-lettuce-wrap',
      label: 'Bottom Lettuce Wrap',
      fallbackType: 'bottom-bun-lettuce',
      photoKey: 'lettuce',
      isFlippedVertical: true,
      widthClass: 'w-48 sm:w-56',
      assembledOverlapClass: '-mt-5',
      explodedGapClass: 'my-0.5',
    });
  } else {
    layers.push({
      key: `bottom-bun-${config.bunId}`,
      label: config.bunId === 'brioche' ? 'Brioche Bottom Bun' : 'Sesame Bottom Bun',
      fallbackType: config.bunId === 'sesame' ? 'bottom-bun-sesame' : 'bottom-bun-brioche',
      photoKey: 'bottomBun',
      filterClass:
        config.bunId === 'brioche' ? 'brightness-105 saturate-110' : undefined,
      widthClass: 'w-48 sm:w-56',
      assembledOverlapClass: '-mt-4',
      explodedGapClass: 'my-0.5',
    });
  }

  return layers;
}
