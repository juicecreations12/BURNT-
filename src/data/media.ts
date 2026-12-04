import {MediaAsset} from '../types/burnt';

/**
 * Centralised photographic asset configuration.
 * Replace any `src` path here to update imagery across the entire site without editing components.
 */
export const MEDIA_ASSETS = {
  heroBurger: {
    id: 'hero-burger',
    src: '/src/assets/images/hero_burnt_burger_1796397149609.jpg',
    alt: 'BURNT. double smash burger with dripping melted cheddar, toasted brioche bun, and flame-orange signature sauce on dark carbon slate',
    aspectRatio: '4:3',
    fallbackLabel: 'SIGNATURE DOUBLE SMASH',
  },
  theOriginal: {
    id: 'the-original',
    src: '/src/assets/images/product_the_original_1796397148574.jpg',
    alt: 'THE ORIGINAL burger featuring double smash beef patties, melted cheddar, toasted brioche, and tangy orange signature sauce',
    aspectRatio: '4:3',
    fallbackLabel: '01 · THE ORIGINAL',
  },
  afterburn: {
    id: 'afterburn',
    src: '/src/assets/images/product_afterburn_1796397149556.jpg',
    alt: 'AFTERBURN crispy buttermilk fried chicken burger with hot glaze, crunchy slaw, and spicy mayo on a dark surface',
    aspectRatio: '4:3',
    fallbackLabel: '02 · AFTERBURN',
  },
  theOutlaw: {
    id: 'the-outlaw',
    src: '/src/assets/images/product_the_outlaw_1796397149654.jpg',
    alt: 'THE OUTLAW seared beef burger stacked with smoky thick-cut bacon, melted cheddar, and caramelised onions',
    aspectRatio: '4:3',
    fallbackLabel: '03 · THE OUTLAW',
  },
  noMercy: {
    id: 'no-mercy',
    src: '/src/assets/images/product_no_mercy_1796397149966.jpg',
    alt: 'NO MERCY double beef burger layered with fresh green jalapenos, cracked pepper sauce, and extra cascading cheddar',
    aspectRatio: '4:3',
    fallbackLabel: '04 · NO MERCY',
  },
  cravingMacro: {
    id: 'craving-macro',
    src: '/src/assets/images/editorial_burnt_craving_1796397150095.jpg',
    alt: 'Macro close-up of lacy seared smash burger edges, bubbling cheddar cheese, and crisp seasoned fries on dark carbon slate',
    aspectRatio: '16:9',
    fallbackLabel: 'BUILT TO BE CRAVED',
  },
} satisfies Record<string, MediaAsset>;

export type MediaAssetKey = keyof typeof MEDIA_ASSETS;

/**
 * Isolated eye-level studio food photography for the 7-layer cinematic intro sequence.
 */
export const INTRO_LAYER_PHOTOS = {
  topBun: {
    src: '/src/assets/images/intro_layer_top_bun_1796397895545.jpg',
    alt: 'Toasted sesame brioche top bun dome',
    cropBottomRatio: 0.72,
  },
  bottomBun: {
    src: '/src/assets/images/intro_layer_bottom_bun_1796397896345.jpg',
    alt: 'Toasted golden brioche bottom bun',
  },
  beefPatty: {
    src: '/src/assets/images/intro_layer_beef_patty_1796397897139.jpg',
    alt: 'Seared smash beef patty with charred lacy edges',
  },
  cheddar: {
    src: '/src/assets/images/intro_layer_cheddar_1796397896766.jpg',
    alt: 'Melted aged cheddar cheese with cascading drips',
  },
  lettuce: {
    src: '/src/assets/images/intro_layer_lettuce_1796397898080.jpg',
    alt: 'Crisp curly green leaf lettuce',
  },
  tomatoPickles: {
    src: '/src/assets/images/intro_layer_tomato_pickles_1796397898821.jpg',
    alt: 'Ripe red tomato slices and ribbed dill pickles',
  },
  crispyChicken: {
    src: '/src/assets/images/builder_layer_crispy_chicken_1796398516366.jpg',
    alt: 'Golden crispy buttermilk fried chicken fillet',
  },
  bacon: {
    src: '/src/assets/images/builder_layer_bacon_1796398516812.jpg',
    alt: 'Crispy thick-cut smoked bacon strips',
  },
  caramelisedOnions: {
    src: '/src/assets/images/builder_layer_caramelised_onions_1796398516908.jpg',
    alt: 'Slow-cooked glossy caramelised onions',
  },
  jalapenos: {
    src: '/src/assets/images/builder_layer_jalapenos_1796398516618.jpg',
    alt: 'Fresh sliced green jalapeño rings',
    removeInteriorPureWhite: true,
  },
  tomato: {
    src: '/src/assets/images/builder_layer_tomato_1796398517556.jpg',
    alt: 'Thick ripe heirloom tomato slices',
  },
  pickles: {
    src: '/src/assets/images/builder_layer_pickles_1796398518053.jpg',
    alt: 'Crisp ribbed dill pickle chips',
  },
  sauceSplatter: {
    src: '/src/assets/images/intro_sauce_splatter_1796399189593.jpg',
    alt: 'Flame-orange spicy burger sauce liquid splash',
  },
  signatureSauce: {
    src: '/src/assets/images/intro_layer_signature_sauce_1796399190273.jpg',
    alt: 'Glossy flame-orange signature burger sauce with cracked pepper drips',
  },
} as const;

