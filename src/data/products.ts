import {BurgerProduct} from '../types/burnt';

export const SIGNATURE_BURGERS: BurgerProduct[] = [
  {
    id: 'the-original',
    numberLabel: '01',
    name: 'THE ORIGINAL',
    shortDescription:
      'Double smash patty, melted cheddar, toasted brioche and signature sauce.',
    fullDescription:
      'Two lacy-edged dry-aged beef smash patties seared hard on cast iron, layered with double aged cheddar, crisp pickles, toasted butter brioche, and our house flame-orange signature sauce.',
    price: 14.5,
    categories: ['beef'],
    heatLevel: 'Mild',
    keyIngredients: [
      'Double beef smash patty',
      'Aged melted cheddar',
      'Toasted butter brioche',
      'BURNT. signature sauce',
      'House dill pickles',
    ],
    descriptor: 'Double Smash · Signature Sauce',
    mediaKey: 'theOriginal',
    layoutVariant: 'wide-dark',
  },
  {
    id: 'afterburn',
    numberLabel: '02',
    name: 'AFTERBURN',
    shortDescription:
      'Crispy chicken, hot sauce, fresh slaw and spicy mayo.',
    fullDescription:
      'Buttermilk-brined chicken thigh fried to a jagged golden crunch, lacquered in cayenne hot glaze and balanced with cold fennel-cabbage slaw and roasted garlic spicy mayo.',
    price: 15.0,
    categories: ['chicken', 'spicy'],
    heatLevel: 'Hot',
    keyIngredients: [
      'Crispy buttermilk chicken',
      'Cayenne hot glaze',
      'Crisp shredded slaw',
      'Spicy smoked mayo',
      'Toasted brioche bun',
    ],
    descriptor: 'Crispy Chicken · Cayenne Glaze',
    mediaKey: 'afterburn',
    layoutVariant: 'tall-cream',
  },
  {
    id: 'the-outlaw',
    numberLabel: '03',
    name: 'THE OUTLAW',
    shortDescription:
      'Beef, smoky bacon, melted cheese and caramelised onions.',
    fullDescription:
      'Char-grilled seared beef patty stacked with thick-cut applewood smoked bacon, melted sharp cheddar, and slow-cooked sweet balsamic caramelised onions on black-sesame brioche.',
    price: 16.5,
    categories: ['beef'],
    heatLevel: 'Medium',
    keyIngredients: [
      'Seared chuck-brisket beef',
      'Thick-cut smoky bacon',
      'Melted sharp cheddar',
      'Slow-caramelised onions',
      'Black-sesame brioche',
    ],
    descriptor: 'Smoky Bacon · Caramelised Onion',
    mediaKey: 'theOutlaw',
    layoutVariant: 'offset-dark',
  },
  {
    id: 'no-mercy',
    numberLabel: '04',
    name: 'NO MERCY',
    shortDescription:
      'Double beef, jalapeños, pepper sauce and extra cheese.',
    fullDescription:
      'Our loudest stack: double charred beef patties buried under double melted cheddar, fresh-sliced green jalapeños, red onion crunch, and coarse cracked-pepper burn sauce.',
    price: 17.5,
    categories: ['beef', 'spicy'],
    heatLevel: 'Extreme',
    keyIngredients: [
      'Double charred beef patty',
      'Fresh sliced jalapeños',
      'Cracked black-pepper sauce',
      'Extra cascading cheddar',
      'Black & white sesame bun',
    ],
    descriptor: 'Double Beef · Jalapeño Heat',
    mediaKey: 'noMercy',
    layoutVariant: 'wide-flame',
  },
];

export const MENU_CATEGORY_TABS: Array<{id: 'all' | 'beef' | 'chicken' | 'spicy'; label: string}> = [
  {id: 'all', label: 'All Lineup'},
  {id: 'beef', label: 'Beef Smash'},
  {id: 'chicken', label: 'Crispy Chicken'},
  {id: 'spicy', label: 'High Heat'},
];
