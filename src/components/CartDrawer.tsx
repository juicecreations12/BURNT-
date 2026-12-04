import {useEffect} from 'react';
import {ArrowRight, Minus, Plus, ShoppingBag, Trash2, X} from 'lucide-react';
import {useCart} from '../context/CartContext';
import {formatPrice} from '../utils/pricing';
import {FoodImage} from './FoodImage';

export function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    deliveryFee,
    total,
    freeDeliveryThreshold,
    isCartOpen,
    closeCart,
    openCheckout,
    updateItemQuantity,
    removeItem,
    clearCart,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const remainingForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      onClick={closeCart}
    >
      <div
        className="w-full max-w-md h-full bg-[#141414] text-[#F3EBDD] border-l border-white/15 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/15 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-[#F4511E]" aria-hidden="true" />
            <h2 className="font-display text-3xl uppercase tracking-wide leading-none">
              YOUR CART <span className="text-[#DFFF35] tabular-nums">({itemCount})</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart drawer"
            className="w-10 h-10 inline-flex items-center justify-center border border-white/20 hover:border-[#DFFF35] hover:text-[#DFFF35] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 border border-white/15 bg-[#1B1B1B] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#F4511E]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-3xl uppercase">YOUR TRAY IS EMPTY.</h3>
              <p className="mt-2 max-w-xs text-sm text-[#F3EBDD]/70">
                Grab a signature smash burger from the lineup or stack your own in the builder.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href="#menu"
                  onClick={closeCart}
                  className="px-4 py-2.5 bg-[#F4511E] text-[#111111] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#DFFF35] transition-colors"
                >
                  Explore Menu
                </a>
                <a
                  href="#builder"
                  onClick={closeCart}
                  className="px-4 py-2.5 border border-white/25 text-[#F3EBDD] font-mono text-xs uppercase tracking-wider hover:border-[#DFFF35] hover:text-[#DFFF35] transition-colors"
                >
                  Build Burger
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Free Delivery Indicator */}
              <div className="p-3 bg-[#1B1B1B] border border-white/10 font-mono text-[11px] uppercase tracking-wider text-[#F3EBDD]/80">
                {remainingForFreeDelivery === 0 ? (
                  <span className="text-[#DFFF35] font-bold">
                    Free simulated delivery unlocked ({formatPrice(freeDeliveryThreshold)}+ order)
                  </span>
                ) : (
                  <span>
                    Add <strong className="text-[#F4511E] tabular-nums">{formatPrice(remainingForFreeDelivery)}</strong> more for free simulated delivery
                  </span>
                )}
              </div>

              <ul className="divide-y divide-white/10">
                {items.map((item) => (
                  <li key={item.id} className="py-4 flex gap-4">
                    {item.mediaKey ? (
                      <FoodImage
                        assetKey={item.mediaKey}
                        className="w-20 h-20 shrink-0 border border-white/15"
                      />
                    ) : (
                      <div className="w-20 h-20 shrink-0 border border-[#F4511E]/50 bg-[#1B1B1B] flex flex-col items-center justify-center text-center p-2">
                        <span className="font-display text-lg leading-none text-[#F4511E]">
                          CUSTOM
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#DFFF35] mt-1">
                          STACK
                        </span>
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-xl uppercase leading-tight text-[#F3EBDD]">
                          {item.name}
                        </h3>
                        <span className="font-mono text-sm font-bold text-[#F3EBDD] tabular-nums shrink-0">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </span>
                      </div>

                      <div className="mt-1 space-y-0.5 text-xs text-[#F3EBDD]/65">
                        {item.details.map((line) => (
                          <p key={line} className="leading-snug">
                            {line}
                          </p>
                        ))}
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center border border-white/20 bg-[#111111]">
                          <button
                            type="button"
                            onClick={() => updateItemQuantity(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center hover:text-[#DFFF35] transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center font-mono text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateItemQuantity(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center hover:text-[#DFFF35] transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name} from cart`}
                          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#F3EBDD]/55 hover:text-[#F4511E] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-white/15 bg-[#111111] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#F3EBDD]/75">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-[#F3EBDD]/75">
                <span>Simulated Delivery</span>
                <span className="font-mono tabular-nums">
                  {deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
                </span>
              </div>
              <div className="pt-2 border-t border-white/15 flex items-center justify-between text-base font-bold text-[#F3EBDD]">
                <span className="font-display text-2xl uppercase tracking-wide">Total</span>
                <span
                  data-testid="cart-total-amount"
                  className="font-display text-3xl text-[#DFFF35] tabular-nums"
                >
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={clearCart}
                className="px-3.5 py-3.5 border border-white/20 font-mono text-xs uppercase tracking-wider text-[#F3EBDD]/75 hover:border-[#F4511E] hover:text-[#F4511E] transition-colors cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={openCheckout}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#F4511E] text-[#111111] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#DFFF35] transition-colors cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
