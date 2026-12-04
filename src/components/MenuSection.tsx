import {useState} from 'react';
import {MENU_CATEGORY_TABS, SIGNATURE_BURGERS} from '../data/products';
import {useCart} from '../context/CartContext';
import {BurgerProduct, ProductCategoryFilter} from '../types/burnt';
import {filterProducts} from '../utils/pricing';
import {ProductCard} from './ProductCard';
import {ProductQuickView} from './ProductQuickView';

export function MenuSection() {
  const {addSignatureBurger} = useCart();
  const [activeCategory, setActiveCategory] = useState<ProductCategoryFilter>('all');
  const [quickViewProduct, setQuickViewProduct] = useState<BurgerProduct | null>(null);

  const visibleProducts = filterProducts(SIGNATURE_BURGERS, activeCategory);

  return (
    <section id="menu" className="scroll-mt-20 bg-[#111111] text-[#F3EBDD] py-16 sm:py-24 burnt-grain">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-white/15">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#F4511E] font-bold">
              02 · Signature Burgers
            </p>
            <h2
              className="mt-2 font-display uppercase leading-[0.88] tracking-tight"
              style={{fontSize: 'clamp(3.25rem, 7vw, 6.25rem)'}}
            >
              THE LINEUP<span className="text-[#F4511E]">.</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter burgers by category"
            className="flex flex-wrap items-center gap-2"
          >
            {MENU_CATEGORY_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 py-2.5 font-mono text-xs uppercase tracking-wider border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#DFFF35] text-[#111111] border-[#DFFF35] font-bold'
                      : 'bg-[#181818] text-[#F3EBDD]/80 border-white/15 hover:border-[#F4511E] hover:text-[#F3EBDD]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Column Editorial Product Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={(item) => addSignatureBurger(item, 1)}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </div>

      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(product, qty) => addSignatureBurger(product, qty)}
      />
    </section>
  );
}
