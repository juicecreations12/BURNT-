import {
  BUN_OPTIONS,
  CHEESE_OPTIONS,
  PATTY_OPTIONS,
  SAUCE_OPTIONS,
  TOPPING_OPTIONS,
} from '../data/burgerOptions';
import {
  BurgerProduct,
  CartItem,
  CheckoutFormData,
  CustomBurgerConfig,
  ProductCategoryFilter,
} from '../types/burnt';

export const DELIVERY_FEE = 3.5;
export const FREE_DELIVERY_THRESHOLD = 35.0;

export function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function formatPrice(value: number): string {
  return `$${roundCurrency(value).toFixed(2)}`;
}

export function filterProducts(
  products: BurgerProduct[],
  category: ProductCategoryFilter,
): BurgerProduct[] {
  if (category === 'all') {
    return products;
  }
  return products.filter((product) => product.categories.includes(category));
}

export function calculateCustomBurgerPrice(config: CustomBurgerConfig): number {
  const bun = BUN_OPTIONS.find((item) => item.id === config.bunId);
  const patty = PATTY_OPTIONS.find((item) => item.id === config.pattyId);
  const cheese = CHEESE_OPTIONS.find((item) => item.id === config.cheeseId);

  let total = (bun?.price ?? 0) + (patty?.price ?? 0) + (cheese?.price ?? 0);

  for (const toppingId of config.toppingIds) {
    const topping = TOPPING_OPTIONS.find((item) => item.id === toppingId);
    if (topping) {
      total += topping.price;
      if (config.extraToppingIds.includes(toppingId)) {
        total += topping.extraPrice ?? topping.price;
      }
    }
  }

  for (const sauceId of config.sauceIds) {
    const sauce = SAUCE_OPTIONS.find((item) => item.id === sauceId);
    if (sauce) {
      total += sauce.price;
    }
  }

  return roundCurrency(total);
}

export function formatCustomBurgerSummary(config: CustomBurgerConfig): string[] {
  const parts: string[] = [];

  const bun = BUN_OPTIONS.find((item) => item.id === config.bunId);
  const patty = PATTY_OPTIONS.find((item) => item.id === config.pattyId);
  const cheese = CHEESE_OPTIONS.find((item) => item.id === config.cheeseId);

  if (bun) parts.push(`Bun: ${bun.label}`);
  if (patty) parts.push(`Patty: ${patty.label}`);
  if (cheese) parts.push(`Cheese: ${cheese.label}`);

  if (config.toppingIds.length > 0) {
    const toppingLabels = config.toppingIds
      .map((id) => {
        const option = TOPPING_OPTIONS.find((item) => item.id === id);
        if (!option) return null;
        return config.extraToppingIds.includes(id)
          ? `${option.label} (2x Extra)`
          : option.label;
      })
      .filter((label): label is string => Boolean(label));
    if (toppingLabels.length > 0) {
      parts.push(`Toppings: ${toppingLabels.join(', ')}`);
    }
  } else {
    parts.push('Toppings: None');
  }

  if (config.sauceIds.length > 0) {
    const sauceLabels = config.sauceIds
      .map((id) => SAUCE_OPTIONS.find((item) => item.id === id)?.label)
      .filter((label): label is string => Boolean(label));
    if (sauceLabels.length > 0) {
      parts.push(`Sauces: ${sauceLabels.join(', ')}`);
    }
  } else {
    parts.push('Sauces: Dry');
  }

  return parts;
}

export function calculateCartTotals(items: CartItem[]): {
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  freeDeliveryThreshold: number;
} {
  const itemCount = items.reduce((sum, item) => sum + Math.max(0, item.quantity), 0);
  const subtotal = roundCurrency(
    items.reduce((sum, item) => sum + item.unitPrice * Math.max(0, item.quantity), 0),
  );
  const deliveryFee =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = roundCurrency(subtotal + deliveryFee);

  return {
    itemCount,
    subtotal,
    deliveryFee,
    total,
    freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
  };
}

export function validateCheckoutForm(
  data: CheckoutFormData,
): Partial<Record<keyof CheckoutFormData, string>> {
  const errors: Partial<Record<keyof CheckoutFormData, string>> = {};

  const trimmedName = data.customerName.trim();
  if (!trimmedName) {
    errors.customerName = 'Enter your name for the simulated order.';
  } else if (trimmedName.length < 2) {
    errors.customerName = 'Name must be at least 2 characters.';
  }

  const trimmedPhone = data.contactNumber.trim();
  const digitsOnly = trimmedPhone.replace(/\D/g, '');
  if (!trimmedPhone) {
    errors.contactNumber = 'Enter a contact phone number.';
  } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.contactNumber = 'Enter a valid phone number (7–15 digits).';
  }

  const trimmedAddress = data.deliveryAddress.trim();
  if (!trimmedAddress) {
    errors.deliveryAddress = 'Enter a delivery address for the summary.';
  } else if (trimmedAddress.length < 8) {
    errors.deliveryAddress = 'Include street and city/postcode details.';
  }

  return errors;
}

export function generateSimulatedOrderRef(seed?: number): string {
  const num =
    typeof seed === 'number'
      ? Math.abs(Math.floor(seed)) % 9000 + 1000
      : Math.floor(1000 + Math.random() * 9000);
  return `BRN-${num}`;
}
