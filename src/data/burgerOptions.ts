import {BuilderOption, CustomBurgerConfig} from '../types/burnt';

export const BUN_OPTIONS: BuilderOption[] = [
  {id: 'brioche', label: 'Brioche', price: 2.5, detail: 'Toasted butter glaze'},
  {id: 'sesame', label: 'Sesame', price: 2.5, detail: 'Char-kissed black & white seed'},
  {id: 'lettuce-wrap', label: 'Lettuce wrap', price: 2.0, detail: 'Crisp iceberg shell'},
];

export const PATTY_OPTIONS: BuilderOption[] = [
  {id: 'single-beef', label: 'Single beef', price: 7.5, detail: '120g dry-aged smash'},
  {id: 'double-beef', label: 'Double beef', price: 11.0, detail: '240g crispy-edge twin smash'},
  {id: 'crispy-chicken', label: 'Crispy chicken', price: 9.0, detail: 'Buttermilk crunch fillet'},
];

export const CHEESE_OPTIONS: BuilderOption[] = [
  {id: 'cheddar', label: 'Cheddar', price: 1.5, detail: 'Sharp aged melt'},
  {id: 'american', label: 'American cheese', price: 1.25, detail: 'Velvet diner slice'},
  {id: 'no-cheese', label: 'No cheese', price: 0, detail: 'Clean sear'},
];

export const TOPPING_OPTIONS: BuilderOption[] = [
  {id: 'lettuce', label: 'Lettuce', price: 0.5, extraPrice: 0.5, detail: 'Shredded crunch'},
  {id: 'tomato', label: 'Tomato', price: 0.75, extraPrice: 0.75, detail: 'Thick heirloom cut'},
  {id: 'pickles', label: 'Pickles', price: 0.75, extraPrice: 0.75, detail: 'Tangy dill chips'},
  {id: 'jalapenos', label: 'Jalapeños', price: 1.0, extraPrice: 0.9, detail: 'Fresh green heat'},
  {id: 'caramelised-onions', label: 'Caramelised onions', price: 1.25, extraPrice: 1.0, detail: 'Slow-cooked sweet'},
  {id: 'bacon', label: 'Bacon', price: 2.25, extraPrice: 2.0, detail: 'Applewood crisp strips'},
];

export const SAUCE_OPTIONS: BuilderOption[] = [
  {id: 'signature-sauce', label: 'Signature sauce', price: 0.75, detail: 'Smoky flame-orange'},
  {id: 'spicy-mayo', label: 'Spicy mayo', price: 0.75, detail: 'Chilli roasted garlic'},
  {id: 'bbq-sauce', label: 'BBQ sauce', price: 0.75, detail: 'Charred molasses'},
  {id: 'pepper-sauce', label: 'Pepper sauce', price: 0.9, detail: 'Cracked black-pepper kick'},
];

export const DEFAULT_CUSTOM_BURGER: CustomBurgerConfig = {
  bunId: 'brioche',
  pattyId: 'double-beef',
  cheeseId: 'cheddar',
  toppingIds: ['pickles', 'caramelised-onions'],
  extraToppingIds: [],
  sauceIds: ['signature-sauce'],
};
