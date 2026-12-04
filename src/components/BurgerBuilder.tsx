import {useMemo, useState} from 'react';
import {Check, Flame, Layers, RotateCcw, ShoppingBag} from 'lucide-react';
import {
  BUN_OPTIONS,
  CHEESE_OPTIONS,
  DEFAULT_CUSTOM_BURGER,
  PATTY_OPTIONS,
  SAUCE_OPTIONS,
  TOPPING_OPTIONS,
} from '../data/burgerOptions';
import {useCart} from '../context/CartContext';
import {CustomBurgerConfig} from '../types/burnt';
import {buildBurgerLayerStack, BuilderLayerSpec} from '../utils/builderLayers';
import {
  calculateCustomBurgerPrice,
  formatCustomBurgerSummary,
  formatPrice,
} from '../utils/pricing';
import {BurgerLayerVisual} from './BurgerLayerVisual';
import {RealisticSauceLayer, useFoodCutouts} from './RealisticBurgerLayers';

type StackViewMode = 'assembled' | 'exploded';

export function BurgerBuilder() {
  const {addCustomBurger, openCart} = useCart();
  const [config, setConfig] = useState<CustomBurgerConfig>(DEFAULT_CUSTOM_BURGER);
  const [addedBanner, setAddedBanner] = useState(false);
  const [viewMode, setViewMode] = useState<StackViewMode>('assembled');
  const {cutouts, ready: cutoutsReady} = useFoodCutouts();

  const totalPrice = useMemo(() => calculateCustomBurgerPrice(config), [config]);
  const summaryLines = useMemo(() => formatCustomBurgerSummary(config), [config]);
  const liveLayers = useMemo(() => buildBurgerLayerStack(config), [config]);

  const toggleTopping = (id: string) => {
    setConfig((prev) => {
      const exists = prev.toppingIds.includes(id);
      if (exists) {
        return {
          ...prev,
          toppingIds: prev.toppingIds.filter((t) => t !== id),
          extraToppingIds: prev.extraToppingIds.filter((t) => t !== id),
        };
      }
      return {
        ...prev,
        toppingIds: [...prev.toppingIds, id],
      };
    });
  };

  const toggleExtraTopping = (id: string) => {
    setConfig((prev) => {
      if (!prev.toppingIds.includes(id)) return prev;
      const isExtra = prev.extraToppingIds.includes(id);
      return {
        ...prev,
        extraToppingIds: isExtra
          ? prev.extraToppingIds.filter((t) => t !== id)
          : [...prev.extraToppingIds, id],
      };
    });
  };

  const toggleSauce = (id: string) => {
    setConfig((prev) => {
      const exists = prev.sauceIds.includes(id);
      return {
        ...prev,
        sauceIds: exists
          ? prev.sauceIds.filter((s) => s !== id)
          : [...prev.sauceIds, id],
      };
    });
  };

  const handleReset = () => {
    setConfig(DEFAULT_CUSTOM_BURGER);
    setAddedBanner(false);
  };

  const handleAddToCart = () => {
    addCustomBurger(config);
    setAddedBanner(true);
    window.setTimeout(() => setAddedBanner(false), 2600);
  };

  const renderRealisticLayer = (layer: BuilderLayerSpec) => {
    if (layer.sauceId) {
      return (
        <RealisticSauceLayer
          sauceId={layer.sauceId}
          cutoutSrc={cutoutsReady ? cutouts.signatureSauce : undefined}
          className={layer.isFlippedHorizontal ? '-scale-x-100' : ''}
        />
      );
    }

    const cutoutUrl = layer.photoKey ? cutouts[layer.photoKey] : undefined;
    if (!cutoutUrl || !cutoutsReady) {
      return <BurgerLayerVisual type={layer.fallbackType} label={layer.label} />;
    }

    const orientationClasses = [
      layer.isFlippedHorizontal ? '-scale-x-100' : '',
      layer.isFlippedVertical ? '-scale-y-100' : '',
      layer.transformClass ?? '',
      layer.filterClass ?? '',
    ]
      .filter(Boolean)
      .join(' ');

    if (layer.isDoubleBeef) {
      const hasMidCheese = config.cheeseId !== 'no-cheese' && Boolean(cutouts.cheddar);
      const midCheeseFilter =
        config.cheeseId === 'american'
          ? 'brightness-115 saturate-95 hue-rotate-[12deg]'
          : '';
      return (
        <div className="relative flex flex-col items-center">
          <img
            src={cutoutUrl}
            alt="Upper seared smash beef patty"
            draggable={false}
            className="relative z-20 w-full h-auto object-contain select-none drop-shadow-[0_12px_18px_rgba(0,0,0,0.85)]"
          />
          {hasMidCheese && cutouts.cheddar && (
            <img
              src={cutouts.cheddar}
              alt=""
              aria-hidden="true"
              draggable={false}
              className={`relative z-10 w-[96%] h-auto object-contain select-none -my-3 -scale-x-100 drop-shadow-[0_8px_12px_rgba(0,0,0,0.7)] ${midCheeseFilter}`}
            />
          )}
          <img
            src={cutoutUrl}
            alt="Lower seared smash beef patty"
            draggable={false}
            className={`relative z-0 w-full h-auto object-contain select-none -scale-x-100 translate-x-0.5 drop-shadow-[0_14px_20px_rgba(0,0,0,0.9)] ${
              hasMidCheese ? '-mt-2.5' : '-mt-3.5'
            }`}
          />
        </div>
      );
    }

    return (
      <img
        src={cutoutUrl}
        alt={layer.label}
        draggable={false}
        className={`w-full h-auto object-contain select-none drop-shadow-[0_12px_18px_rgba(0,0,0,0.85)] ${orientationClasses}`}
      />
    );
  };

  return (
    <section
      id="builder"
      className="scroll-mt-20 bg-[#111111] text-[#F3EBDD] py-16 sm:py-24 burnt-grain border-b border-white/10"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#F4511E] font-bold">
              04 · Interactive Burger Lab
            </p>
            <h2
              className="mt-2 font-display uppercase leading-[0.88] tracking-tight"
              style={{fontSize: 'clamp(3.25rem, 6.8vw, 6rem)'}}
            >
              BUILD YOUR <span className="text-[#DFFF35]">BURGER.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 border border-white/25 font-mono text-xs uppercase tracking-wider text-[#F3EBDD] hover:border-[#DFFF35] hover:text-[#DFFF35] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Stack</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Live Stack Preview & Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#181818] border border-white/15 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-widest text-[#F3EBDD]/70 pb-3 border-b border-white/10">
              <span className="inline-flex items-center gap-1.5 text-[#F4511E] font-bold">
                <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LIVE LAYER PREVIEW</span>
              </span>

              <div className="flex items-center gap-3">
                <div
                  role="group"
                  aria-label="Stack view mode"
                  className="inline-flex border border-white/20 bg-[#111111]"
                >
                  <button
                    type="button"
                    aria-pressed={viewMode === 'assembled'}
                    onClick={() => setViewMode('assembled')}
                    className={`px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                      viewMode === 'assembled'
                        ? 'bg-[#DFFF35] text-[#111111]'
                        : 'text-[#F3EBDD]/75 hover:text-[#F3EBDD]'
                    }`}
                  >
                    Assembled
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === 'exploded'}
                    onClick={() => setViewMode('exploded')}
                    className={`px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase transition-colors border-l border-white/20 cursor-pointer inline-flex items-center gap-1 ${
                      viewMode === 'exploded'
                        ? 'bg-[#F4511E] text-[#111111]'
                        : 'text-[#F3EBDD]/75 hover:text-[#F3EBDD]'
                    }`}
                  >
                    <Layers className="w-2.5 h-2.5" aria-hidden="true" />
                    <span>Exploded</span>
                  </button>
                </div>
                <span className="tabular-nums text-[11px]">{liveLayers.length} LAYERS</span>
              </div>
            </div>

            {/* Central-Axis Photorealistic Studio Burger Stack */}
            <div
              data-testid="builder-preview-stack"
              className="relative my-4 py-6 px-4 bg-[#111111] border border-white/10 flex flex-col items-center justify-center min-h-[270px] overflow-hidden"
            >
              {/* Warm studio flame rim lighting */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 54%, rgba(244, 81, 30, 0.24) 0%, rgba(244, 81, 30, 0.06) 38%, rgba(17, 17, 17, 0) 70%)',
                }}
              />

              <div
                className={`relative z-10 flex flex-col items-center justify-center w-full py-1 transition-transform duration-300 ${
                  viewMode === 'exploded' && liveLayers.length >= 9
                    ? 'scale-[0.82] -my-8'
                    : viewMode === 'exploded'
                      ? 'scale-[0.9] -my-4'
                      : liveLayers.length >= 10
                        ? 'scale-[0.92] -my-2'
                        : ''
                }`}
              >
                {liveLayers.map((layer, index) => (
                  <div
                    key={layer.key}
                    style={{zIndex: liveLayers.length - index}}
                    className={`${layer.widthClass} ${
                      viewMode === 'assembled'
                        ? layer.assembledOverlapClass
                        : layer.explodedGapClass
                    } transition-all duration-300 animate-builder-layer-drop relative`}
                  >
                    {renderRealisticLayer(layer)}
                  </div>
                ))}
              </div>

              {/* Grounded dark studio contact shadow */}
              <div
                aria-hidden="true"
                className="relative z-0 mt-1 h-4 w-44 sm:w-52 rounded-[100%] bg-black/90 blur-md"
              />
            </div>

            {/* Selected Ingredient Summary */}
            <div className="space-y-1 pb-4 border-b border-white/10">
              {summaryLines.map((line) => (
                <p key={line} className="font-mono text-xs text-[#F3EBDD]/85 leading-relaxed">
                  {line}
                </p>
              ))}
            </div>

            {/* Price & Add to Cart Action */}
            <div className="mt-4 flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#F3EBDD]/60">
                  Custom Stack Total
                </div>
                <div
                  data-testid="builder-total-price"
                  className="font-display text-4xl sm:text-5xl text-[#DFFF35] tabular-nums leading-none mt-1"
                >
                  {formatPrice(totalPrice)}
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-[#F4511E] text-[#111111] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#DFFF35] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Add Custom Burger</span>
              </button>
            </div>

            {addedBanner && (
              <div
                role="status"
                className="mt-4 p-3 bg-[#DFFF35] text-[#111111] flex items-center justify-between gap-3 font-mono text-xs font-bold uppercase tracking-wider"
              >
                <span className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Custom burger added to cart</span>
                </span>
                <button
                  type="button"
                  onClick={openCart}
                  className="underline underline-offset-4 cursor-pointer"
                >
                  View Cart
                </button>
              </div>
            )}
          </div>

          {/* Right Customisation Steps */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Bun */}
            <fieldset className="border border-white/15 bg-[#161616] p-5 sm:p-6">
              <legend className="px-2 font-mono text-xs uppercase tracking-widest text-[#F4511E] font-bold">
                01 · Choose Your Bun
              </legend>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {BUN_OPTIONS.map((bun) => {
                  const active = config.bunId === bun.id;
                  return (
                    <button
                      key={bun.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setConfig((prev) => ({...prev, bunId: bun.id}))}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#F3EBDD] text-[#111111] border-[#F3EBDD]'
                          : 'bg-[#111111] text-[#F3EBDD] border-white/15 hover:border-[#F4511E]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-xl uppercase">{bun.label}</span>
                        <span className="font-mono text-xs font-bold tabular-nums">
                          {formatPrice(bun.price)}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs ${
                          active ? 'text-[#111111]/75' : 'text-[#F3EBDD]/60'
                        }`}
                      >
                        {bun.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 2: Patty */}
            <fieldset className="border border-white/15 bg-[#161616] p-5 sm:p-6">
              <legend className="px-2 font-mono text-xs uppercase tracking-widest text-[#F4511E] font-bold">
                02 · Pick Your Patty
              </legend>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PATTY_OPTIONS.map((patty) => {
                  const active = config.pattyId === patty.id;
                  return (
                    <button
                      key={patty.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setConfig((prev) => ({...prev, pattyId: patty.id}))}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#F3EBDD] text-[#111111] border-[#F3EBDD]'
                          : 'bg-[#111111] text-[#F3EBDD] border-white/15 hover:border-[#F4511E]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-xl uppercase">{patty.label}</span>
                        <span className="font-mono text-xs font-bold tabular-nums">
                          {formatPrice(patty.price)}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs ${
                          active ? 'text-[#111111]/75' : 'text-[#F3EBDD]/60'
                        }`}
                      >
                        {patty.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 3: Cheese */}
            <fieldset className="border border-white/15 bg-[#161616] p-5 sm:p-6">
              <legend className="px-2 font-mono text-xs uppercase tracking-widest text-[#F4511E] font-bold">
                03 · Cheese Melt
              </legend>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CHEESE_OPTIONS.map((cheese) => {
                  const active = config.cheeseId === cheese.id;
                  return (
                    <button
                      key={cheese.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setConfig((prev) => ({...prev, cheeseId: cheese.id}))}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#F3EBDD] text-[#111111] border-[#F3EBDD]'
                          : 'bg-[#111111] text-[#F3EBDD] border-white/15 hover:border-[#F4511E]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-xl uppercase">{cheese.label}</span>
                        <span className="font-mono text-xs font-bold tabular-nums">
                          {cheese.price === 0 ? 'Free' : `+${formatPrice(cheese.price)}`}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs ${
                          active ? 'text-[#111111]/75' : 'text-[#F3EBDD]/60'
                        }`}
                      >
                        {cheese.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 4: Toppings with Extra 2x Toggle */}
            <fieldset className="border border-white/15 bg-[#161616] p-5 sm:p-6">
              <legend className="px-2 font-mono text-xs uppercase tracking-widest text-[#F4511E] font-bold">
                04 · Stack Toppings &amp; Extra Portions
              </legend>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TOPPING_OPTIONS.map((topping) => {
                  const selected = config.toppingIds.includes(topping.id);
                  const hasExtra = config.extraToppingIds.includes(topping.id);
                  return (
                    <div
                      key={topping.id}
                      className={`border transition-colors flex items-stretch ${
                        selected
                          ? 'bg-[#F3EBDD] text-[#111111] border-[#F3EBDD]'
                          : 'bg-[#111111] text-[#F3EBDD] border-white/15'
                      }`}
                    >
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleTopping(topping.id)}
                        className="flex-1 p-3.5 text-left cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-lg uppercase">{topping.label}</span>
                          <span className="font-mono text-xs font-bold tabular-nums">
                            +{formatPrice(topping.price)}
                          </span>
                        </div>
                        <p
                          className={`mt-0.5 text-xs ${
                            selected ? 'text-[#111111]/75' : 'text-[#F3EBDD]/60'
                          }`}
                        >
                          {topping.detail}
                        </p>
                      </button>

                      {selected && (
                        <button
                          type="button"
                          aria-pressed={hasExtra}
                          aria-label={`Extra ${topping.label}`}
                          onClick={() => toggleExtraTopping(topping.id)}
                          className={`px-3 border-l border-[#111111]/20 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                            hasExtra
                              ? 'bg-[#DFFF35] text-[#111111]'
                              : 'bg-[#111111]/10 text-[#111111] hover:bg-[#F4511E] hover:text-[#111111]'
                          }`}
                        >
                          {hasExtra
                            ? '2x Extra'
                            : `+ Extra (${formatPrice(topping.extraPrice ?? topping.price)})`}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 5: Sauces */}
            <fieldset className="border border-white/15 bg-[#161616] p-5 sm:p-6">
              <legend className="px-2 font-mono text-xs uppercase tracking-widest text-[#F4511E] font-bold">
                05 · Loud Sauces (Multi-Select)
              </legend>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SAUCE_OPTIONS.map((sauce) => {
                  const selected = config.sauceIds.includes(sauce.id);
                  return (
                    <button
                      key={sauce.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleSauce(sauce.id)}
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#F4511E] text-[#111111] border-[#F4511E]'
                          : 'bg-[#111111] text-[#F3EBDD] border-white/15 hover:border-[#F4511E]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-lg uppercase">{sauce.label}</span>
                        <span className="font-mono text-xs font-bold tabular-nums">
                          +{formatPrice(sauce.price)}
                        </span>
                      </div>
                      <p
                        className={`mt-0.5 text-xs ${
                          selected ? 'text-[#111111]/85' : 'text-[#F3EBDD]/60'
                        }`}
                      >
                        {sauce.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>
        </div>
      </div>
    </section>
  );
}
