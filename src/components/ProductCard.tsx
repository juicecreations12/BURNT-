import {useState} from 'react';
import {Check, Eye, Flame, Plus} from 'lucide-react';
import {BurgerProduct} from '../types/burnt';
import {formatPrice} from '../utils/pricing';
import {FoodImage} from './FoodImage';

interface ProductCardProps {
  product: BurgerProduct;
  onAddToCart: (product: BurgerProduct) => void;
  onQuickView: (product: BurgerProduct) => void;
}

export function ProductCard({product, onAddToCart, onQuickView}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  // Distinctive editorial styling per product so the 4 burgers never look like identical clone cards
  const isWideSplit =
    product.layoutVariant === 'wide-dark' || product.layoutVariant === 'wide-flame';
  const isCreamSurface = product.layoutVariant === 'tall-cream';
  const isFlameAccent = product.layoutVariant === 'wide-flame';

  const containerClass = isCreamSurface
    ? 'bg-[#F3EBDD] text-[#111111] border border-[#111111]'
    : isFlameAccent
      ? 'bg-[#181818] text-[#F3EBDD] border border-[#F4511E]/60'
      : 'bg-[#181818] text-[#F3EBDD] border border-white/15';

  const gridSpanClass = isWideSplit ? 'lg:col-span-7' : 'lg:col-span-5';
  const innerLayoutClass = isWideSplit
    ? 'grid grid-cols-1 md:grid-cols-12 h-full'
    : 'flex flex-col h-full';

  const mutedTextClass = isCreamSurface ? 'text-[#111111]/75' : 'text-[#F3EBDD]/75';
  const dividerClass = isCreamSurface ? 'border-[#111111]/15' : 'border-white/15';

  return (
    <article
      data-testid={`product-card-${product.id}`}
      className={`${gridSpanClass} ${containerClass} group transition-transform duration-200 hover:-translate-y-0.5`}
    >
      <div className={innerLayoutClass}>
        {/* Product Photography */}
        <div className={isWideSplit ? 'md:col-span-6 relative' : 'relative'}>
          <FoodImage
            assetKey={product.mediaKey}
            className={
              isWideSplit
                ? 'aspect-[4/3] md:aspect-auto md:h-full w-full'
                : 'aspect-[4/3] w-full'
            }
            imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute top-3 left-3 bg-[#111111]/90 text-[#F3EBDD] px-2.5 py-1 font-mono text-[11px] uppercase tracking-widest border border-white/15">
            PRODUCT {product.numberLabel}
          </div>
        </div>

        {/* Product Details & Actions */}
        <div
          className={`${
            isWideSplit ? 'md:col-span-6 justify-center' : 'flex-1 justify-between'
          } p-6 sm:p-7 flex flex-col gap-6`}
        >
          <div>
            <div className="flex items-center justify-between gap-3 font-mono text-xs uppercase tracking-widest">
              <span className={isCreamSurface ? 'text-[#F4511E] font-bold' : 'text-[#DFFF35]'}>
                {product.descriptor}
              </span>
              <span className={`inline-flex items-center gap-1 ${mutedTextClass}`}>
                <Flame className="w-3.5 h-3.5 text-[#F4511E]" aria-hidden="true" />
                <span>{product.heatLevel}</span>
              </span>
            </div>

            <h3 className="mt-3 font-display text-4xl sm:text-5xl uppercase tracking-tight leading-none">
              {product.name}
            </h3>

            <p className={`mt-4 text-sm sm:text-base leading-relaxed ${mutedTextClass}`}>
              {product.shortDescription}
            </p>
          </div>

          <div
            className={`${
              isWideSplit ? 'mt-auto' : ''
            } pt-5 border-t ${dividerClass} flex flex-wrap items-center justify-between gap-4`}
          >
            <div className="font-display text-3xl sm:text-4xl tabular-nums leading-none">
              {formatPrice(product.price)}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onQuickView(product)}
                aria-label={`Quick view ${product.name}`}
                className={`inline-flex items-center gap-2 px-3.5 py-2.5 border font-mono text-xs uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isCreamSurface
                    ? 'border-[#111111]/30 text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-[#F3EBDD]'
                    : 'border-white/25 text-[#F3EBDD] hover:border-[#DFFF35] hover:text-[#DFFF35]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Quick View</span>
              </button>

              <button
                type="button"
                onClick={handleAdd}
                aria-label={`Add ${product.name} to cart`}
                className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  justAdded
                    ? 'bg-[#DFFF35] text-[#111111]'
                    : 'bg-[#F4511E] text-[#111111] hover:bg-[#DFFF35]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
