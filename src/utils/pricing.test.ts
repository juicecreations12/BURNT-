import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCartTotals,
  calculateCustomBurgerPrice,
  filterProducts,
  formatCustomBurgerSummary,
  validateCheckoutForm,
} from './pricing';
import {SIGNATURE_BURGERS} from '../data/products';
import {DEFAULT_CUSTOM_BURGER} from '../data/burgerOptions';
import {CartItem} from '../types/burnt';

test('calculateCustomBurgerPrice computes base + toppings + extra multipliers + sauces', () => {
  // Default: brioche (2.5) + double-beef (11.0) + cheddar (1.5) + pickles (0.75) + caramelised-onions (1.25) + signature-sauce (0.75) = 17.75
  assert.equal(calculateCustomBurgerPrice(DEFAULT_CUSTOM_BURGER), 17.75);

  // With extra bacon (2.25 + 2.00) and spicy mayo (0.75)
  const customWithExtra = {
    ...DEFAULT_CUSTOM_BURGER,
    toppingIds: [...DEFAULT_CUSTOM_BURGER.toppingIds, 'bacon'],
    extraToppingIds: ['bacon'],
    sauceIds: ['signature-sauce', 'spicy-mayo'],
  };
  assert.equal(calculateCustomBurgerPrice(customWithExtra), 22.75);
});

test('formatCustomBurgerSummary lists extra toppings clearly', () => {
  const lines = formatCustomBurgerSummary({
    bunId: 'sesame',
    pattyId: 'crispy-chicken',
    cheeseId: 'no-cheese',
    toppingIds: ['jalapenos', 'bacon'],
    extraToppingIds: ['jalapenos'],
    sauceIds: ['pepper-sauce'],
  });
  assert.ok(lines.includes('Bun: Sesame'));
  assert.ok(lines.includes('Patty: Crispy chicken'));
  assert.ok(lines.includes('Cheese: No cheese'));
  assert.ok(lines.includes('Toppings: Jalapeños (2x Extra), Bacon'));
  assert.ok(lines.includes('Sauces: Pepper sauce'));
});

test('calculateCartTotals handles empty cart, delivery fee, and free delivery threshold', () => {
  assert.deepEqual(calculateCartTotals([]), {
    itemCount: 0,
    subtotal: 0,
    deliveryFee: 0,
    total: 0,
    freeDeliveryThreshold: 35,
  });

  const underThreshold: CartItem[] = [
    {
      id: 'item-1',
      type: 'signature',
      productId: 'the-original',
      name: 'THE ORIGINAL',
      unitPrice: 14.5,
      quantity: 2,
      details: ['Double Smash'],
    },
  ];
  assert.deepEqual(calculateCartTotals(underThreshold), {
    itemCount: 2,
    subtotal: 29,
    deliveryFee: 3.5,
    total: 32.5,
    freeDeliveryThreshold: 35,
  });

  const overThreshold: CartItem[] = [
    {
      id: 'item-1',
      type: 'signature',
      productId: 'no-mercy',
      name: 'NO MERCY',
      unitPrice: 17.5,
      quantity: 2,
      details: ['Double Heat'],
    },
  ];
  assert.deepEqual(calculateCartTotals(overThreshold), {
    itemCount: 2,
    subtotal: 35,
    deliveryFee: 0,
    total: 35,
    freeDeliveryThreshold: 35,
  });
});

test('filterProducts filters by category accurately', () => {
  assert.equal(filterProducts(SIGNATURE_BURGERS, 'all').length, 4);
  assert.equal(filterProducts(SIGNATURE_BURGERS, 'beef').length, 3);
  assert.equal(filterProducts(SIGNATURE_BURGERS, 'chicken').length, 1);
  assert.equal(filterProducts(SIGNATURE_BURGERS, 'spicy').length, 2);
});

test('validateCheckoutForm rejects empty/invalid inputs and accepts valid data', () => {
  const emptyErrors = validateCheckoutForm({
    customerName: '',
    contactNumber: '123',
    deliveryAddress: 'Short',
  });
  assert.ok(emptyErrors.customerName);
  assert.ok(emptyErrors.contactNumber);
  assert.ok(emptyErrors.deliveryAddress);

  const validErrors = validateCheckoutForm({
    customerName: 'Alex Mercer',
    contactNumber: '+44 7700 900123',
    deliveryAddress: '42 Carbon Street, London E1 6AN',
  });
  assert.deepEqual(validErrors, {});
});
