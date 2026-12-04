import React, {useEffect, useState} from 'react';
import {AlertCircle, CheckCircle2, Info, X} from 'lucide-react';
import {useCart} from '../context/CartContext';
import {CheckoutFormData, OrderConfirmation} from '../types/burnt';
import {
  formatPrice,
  generateSimulatedOrderRef,
  validateCheckoutForm,
} from '../utils/pricing';

export function CheckoutModal() {
  const {
    items,
    subtotal,
    deliveryFee,
    total,
    isCheckoutOpen,
    closeCheckout,
    openCart,
    clearCart,
  } = useCart();

  const [formData, setFormData] = useState<CheckoutFormData>({
    customerName: '',
    contactNumber: '',
    deliveryAddress: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>({});
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!isCheckoutOpen) {
      setConfirmation(null);
      setErrors({});
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCheckout();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCheckoutOpen, closeCheckout]);

  if (!isCheckoutOpen) return null;

  const handleFieldChange = (field: keyof CheckoutFormData, value: string) => {
    setFormData((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => {
        const next = {...prev};
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const orderResult: OrderConfirmation = {
      orderRef: generateSimulatedOrderRef(),
      customerName: formData.customerName.trim(),
      contactNumber: formData.contactNumber.trim(),
      deliveryAddress: formData.deliveryAddress.trim(),
      items: [...items],
      subtotal,
      deliveryFee,
      total,
      createdAtIso: new Date().toISOString(),
    };

    setConfirmation(orderResult);
    clearCart();
    setFormData({
      customerName: '',
      contactNumber: '',
      deliveryAddress: '',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-heading"
      onClick={closeCheckout}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#151515] text-[#F3EBDD] border border-white/20 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/15">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#F4511E] font-bold">
              BURNT. Simulated Order Flow
            </p>
            <h2
              id="checkout-heading"
              className="mt-1 font-display text-4xl sm:text-5xl uppercase tracking-tight leading-none"
            >
              {confirmation ? 'ORDER SIMULATED.' : 'CHECKOUT DEMO.'}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeCheckout}
            aria-label="Close checkout"
            className="w-10 h-10 inline-flex items-center justify-center border border-white/20 hover:border-[#DFFF35] hover:text-[#DFFF35] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Explicit Portfolio Demonstration Disclaimer */}
        <div className="mt-5 p-4 bg-[#1E1E1E] border border-[#DFFF35]/40 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#DFFF35] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#F3EBDD]/90 leading-relaxed">
            <strong className="text-[#DFFF35] uppercase font-mono">
              Portfolio Demonstration Only:
            </strong>{' '}
            This checkout simulates an order confirmation for the Juice Creation BURNT. concept
            experience. No real payment is processed and no actual restaurant order is placed.
          </p>
        </div>

        {confirmation ? (
          <div data-testid="checkout-confirmation" className="mt-6 space-y-6">
            <div className="p-6 bg-[#111111] border border-[#F4511E] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2.5 text-[#DFFF35]">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold uppercase tracking-widest">
                    Simulated Confirmation Generated
                  </span>
                </div>
                <span
                  data-testid="order-reference"
                  className="font-mono text-lg font-bold text-[#F4511E] tabular-nums"
                >
                  REF #{confirmation.orderRef}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10 text-sm">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-[#F3EBDD]/55">
                    Name
                  </div>
                  <div className="mt-1 font-medium">{confirmation.customerName}</div>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-[#F3EBDD]/55">
                    Contact
                  </div>
                  <div className="mt-1 font-medium tabular-nums">
                    {confirmation.contactNumber}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-[#F3EBDD]/55">
                    Address
                  </div>
                  <div className="mt-1 font-medium">{confirmation.deliveryAddress}</div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                {confirmation.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between text-sm text-[#F3EBDD]/85"
                  >
                    <span>
                      {item.quantity}x {item.name}
                    </span>
                    <span className="font-mono tabular-nums">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-2 border-t border-white/10 flex items-center justify-between font-bold">
                  <span className="font-display text-2xl uppercase">Simulated Total</span>
                  <span className="font-display text-3xl text-[#DFFF35] tabular-nums">
                    {formatPrice(confirmation.total)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={closeCheckout}
              className="w-full py-4 bg-[#F4511E] text-[#111111] font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#DFFF35] transition-colors cursor-pointer"
            >
              Back to BURNT.
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7 space-y-5">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block font-mono text-xs uppercase tracking-widest text-[#F3EBDD]/85 mb-2"
                >
                  Customer Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={formData.customerName}
                  onChange={(e) => handleFieldChange('customerName', e.target.value)}
                  placeholder="Alex Mercer"
                  aria-invalid={Boolean(errors.customerName)}
                  className="w-full px-4 py-3 bg-[#111111] border border-white/25 text-[#F3EBDD] placeholder:text-[#F3EBDD]/35 focus:border-[#DFFF35] focus:outline-none"
                />
                {errors.customerName && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#F4511E]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.customerName}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block font-mono text-xs uppercase tracking-widest text-[#F3EBDD]/85 mb-2"
                >
                  Contact Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={formData.contactNumber}
                  onChange={(e) => handleFieldChange('contactNumber', e.target.value)}
                  placeholder="+44 7700 900123"
                  aria-invalid={Boolean(errors.contactNumber)}
                  className="w-full px-4 py-3 bg-[#111111] border border-white/25 text-[#F3EBDD] placeholder:text-[#F3EBDD]/35 focus:border-[#DFFF35] focus:outline-none"
                />
                {errors.contactNumber && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#F4511E]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.contactNumber}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block font-mono text-xs uppercase tracking-widest text-[#F3EBDD]/85 mb-2"
                >
                  Delivery Address
                </label>
                <textarea
                  id="checkout-address"
                  rows={3}
                  value={formData.deliveryAddress}
                  onChange={(e) => handleFieldChange('deliveryAddress', e.target.value)}
                  placeholder="42 Carbon Street, Shoreditch, E1 6AN"
                  aria-invalid={Boolean(errors.deliveryAddress)}
                  className="w-full px-4 py-3 bg-[#111111] border border-white/25 text-[#F3EBDD] placeholder:text-[#F3EBDD]/35 focus:border-[#DFFF35] focus:outline-none"
                />
                {errors.deliveryAddress && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#F4511E]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.deliveryAddress}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Order Summary Column */}
            <div className="md:col-span-5 bg-[#111111] border border-white/15 p-5 flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#DFFF35] pb-3 border-b border-white/10">
                  Order Summary
                </h3>

                <ul className="mt-4 space-y-3 text-sm">
                  {items.map((item) => (
                    <li key={item.id} className="flex items-start justify-between gap-3">
                      <span className="text-[#F3EBDD]/85">
                        <strong className="font-mono text-[#F4511E] tabular-nums">
                          {item.quantity}x
                        </strong>{' '}
                        {item.name}
                      </span>
                      <span className="font-mono tabular-nums shrink-0">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/15 space-y-2 text-sm">
                <div className="flex justify-between text-[#F3EBDD]/75">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#F3EBDD]/75">
                  <span>Delivery Fee</span>
                  <span className="font-mono tabular-nums">
                    {deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
                  </span>
                </div>
                <div className="pt-2 border-t border-white/15 flex justify-between items-baseline">
                  <span className="font-display text-2xl uppercase">Total</span>
                  <span className="font-display text-3xl text-[#DFFF35] tabular-nums">
                    {formatPrice(total)}
                  </span>
                </div>

                <div className="pt-4 space-y-2.5">
                  <button
                    type="submit"
                    disabled={items.length === 0}
                    className="w-full py-3.5 bg-[#F4511E] text-[#111111] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#DFFF35] disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    Place Simulated Order
                  </button>
                  <button
                    type="button"
                    onClick={openCart}
                    className="w-full py-2.5 border border-white/20 font-mono text-xs uppercase tracking-wider text-[#F3EBDD]/75 hover:border-[#F3EBDD] transition-colors cursor-pointer"
                  >
                    Return to Cart
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
