export type ProductCategory = 'beef' | 'chicken' | 'spicy';
export type ProductCategoryFilter = 'all' | ProductCategory;

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  aspectRatio: '16:9' | '4:3' | '1:1' | '3:4';
  fallbackLabel: string;
}

export interface BurgerProduct {
  id: string;
  numberLabel: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  categories: ProductCategory[];
  heatLevel: 'Mild' | 'Medium' | 'Hot' | 'Extreme';
  keyIngredients: string[];
  descriptor: string;
  mediaKey: keyof typeof import('../data/media').MEDIA_ASSETS;
  layoutVariant: 'wide-dark' | 'tall-cream' | 'offset-dark' | 'wide-flame';
}

export interface BuilderOption {
  id: string;
  label: string;
  price: number;
  extraPrice?: number;
  detail: string;
}

export interface CustomBurgerConfig {
  bunId: string;
  pattyId: string;
  cheeseId: string;
  toppingIds: string[];
  extraToppingIds: string[];
  sauceIds: string[];
}

export interface CartItem {
  id: string;
  type: 'signature' | 'custom';
  productId?: string;
  name: string;
  unitPrice: number;
  quantity: number;
  details: string[];
  mediaKey?: keyof typeof import('../data/media').MEDIA_ASSETS;
  customConfig?: CustomBurgerConfig;
}

export interface CheckoutFormData {
  customerName: string;
  contactNumber: string;
  deliveryAddress: string;
}

export interface OrderConfirmation {
  orderRef: string;
  customerName: string;
  contactNumber: string;
  deliveryAddress: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  createdAtIso: string;
}
