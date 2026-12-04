import {useEffect, useState} from 'react';
import {Flame, Minus, Plus, X} from 'lucide-react';
import {BurgerProduct} from '../types/burnt';
import {formatPrice} from '../utils/pricing';
import {FoodImage} from './FoodImage';

interface ProductQuickViewProps {
  product: BurgerProduct | null;
  onClose: () => void;
  onAddToCart: (product: BurgerProduct, quantity: number) => void;
}

export function ProductQuickView({product, onClose, onAddToCart}: ProductQuickViewProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleConfirmAdd = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#161616] text-[#F3EBDD] border border-white/20"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product quick view"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 bg-[#111111] border border-white/20 text-[#F3EBDD] hover:border-[#DFFF35] hover:text-[#DFFF35] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-6 bg-[#111111]">
            <FoodImage
              assetKey={product.mediaKey}
              eager
              className="aspect-[4/3] md:aspect-auto md:h-full w-full"
            />
          </div>

          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#DFFF35]">
                <span>PRODUCT {product.numberLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#F4511E]">
                  <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{product.heatLevel} Heat</span>
                </span>
              </div>

              <h3
                id="quickview-title"
                className="mt-3 font-display text-4xl sm:text-5xl uppercase tracking-tight leading-none text-[#F3EBDD]"
              >
                {product.name}
              </h3>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F3EBDD]/80">
                {product.fullDescription}
              </p>

              <div className="mt-6 pt-5 border-t border-white/15">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#F3EBDD]/60">
                  Stack Breakdown
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-1.5 text-sm text-[#F3EBDD]">
                  {product.keyIngredients.map((ingredient) => (
                    <li key={ingredient} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#F4511E] shrink-0" aria-hidden="true" />
                      <span>{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center border border-white/25 bg-[#111111]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 inline-flex items-center justify-center hover:text-[#DFFF35] transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-mono text-sm font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-10 inline-flex items-center justify-center hover:text-[#DFFF35] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirmAdd}
                className="flex-1 min-w-[180px] px-5 py-3 bg-[#F4511E] text-[#111111] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#DFFF35] transition-colors tabular-nums cursor-pointer"
              >
                Add to Cart · {formatPrice(product.price * quantity)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
