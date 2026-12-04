import assert from 'node:assert/strict';
import test from 'node:test';
import {DEFAULT_CUSTOM_BURGER} from '../data/burgerOptions';
import {buildBurgerLayerStack} from './builderLayers';

test('default custom burger produces ordered realistic layer stack', () => {
  const stack = buildBurgerLayerStack(DEFAULT_CUSTOM_BURGER);
  assert.deepEqual(
    stack.map((l) => l.key),
    [
      'top-bun-brioche',
      'sauce-signature-sauce',
      'top-caramelised-onions',
      'top-pickles',
      'cheese-cheddar',
      'patty-double-beef',
      'bottom-bun-brioche',
    ],
  );
  const patty = stack.find((l) => l.key === 'patty-double-beef');
  assert.equal(patty?.isDoubleBeef, true);
  assert.equal(patty?.photoKey, 'beefPatty');
});

test('2x extra toppings duplicate layer directly beneath primary topping', () => {
  const stack = buildBurgerLayerStack({
    bunId: 'sesame',
    pattyId: 'crispy-chicken',
    cheeseId: 'no-cheese',
    toppingIds: ['bacon', 'jalapenos'],
    extraToppingIds: ['bacon'],
    sauceIds: ['spicy-mayo', 'bbq-sauce'],
  });

  assert.deepEqual(
    stack.map((l) => l.key),
    [
      'top-bun-sesame',
      'sauce-spicy-mayo',
      'sauce-bbq-sauce',
      'top-bacon',
      'top-bacon-extra',
      'top-jalapenos',
      'patty-crispy-chicken',
      'bottom-bun-sesame',
    ],
  );

  const chicken = stack.find((l) => l.key === 'patty-crispy-chicken');
  assert.equal(chicken?.photoKey, 'crispyChicken');
  assert.equal(stack.some((l) => l.key.startsWith('cheese-')), false);
});

test('lettuce wrap uses flipped bottom lettuce photo cutout', () => {
  const stack = buildBurgerLayerStack({
    bunId: 'lettuce-wrap',
    pattyId: 'single-beef',
    cheeseId: 'american',
    toppingIds: ['lettuce'],
    extraToppingIds: [],
    sauceIds: [],
  });

  const top = stack[0];
  const bottom = stack[stack.length - 1];
  assert.equal(top.photoKey, 'lettuce');
  assert.equal(bottom.photoKey, 'lettuce');
  assert.equal(bottom.isFlippedVertical, true);
});
