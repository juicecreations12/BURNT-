import {FoodImage} from './FoodImage';

export function BrandStory() {
  return (
    <section
      id="story"
      className="scroll-mt-20 bg-[#F3EBDD] text-[#111111] py-16 sm:py-24 border-b border-[#111111]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Photography Stack */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            <div className="bg-[#111111] p-2.5 border border-[#111111]">
              <FoodImage assetKey="afterburn" className="aspect-[4/3] sm:h-full w-full" />
            </div>
            <div className="bg-[#111111] p-2.5 border border-[#111111] sm:translate-y-6">
              <FoodImage assetKey="theOutlaw" className="aspect-[4/3] sm:h-full w-full" />
            </div>
          </div>

          {/* Manifesto Copy */}
          <div className="lg:col-span-6 lg:pl-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#F4511E] font-bold">
              05 · Brand Story
            </p>
            <h2
              className="mt-3 font-display uppercase leading-[0.88] tracking-tight text-[#111111]"
              style={{fontSize: 'clamp(3.25rem, 6.2vw, 5.5rem)', textWrap: 'balance'}}
            >
              NOT BUILT TO <span className="text-[#F4511E]">BLEND IN.</span>
            </h2>

            <p className="mt-6 text-lg sm:text-xl font-medium leading-relaxed text-[#111111]">
              BURNT. believes food should have personality. The experience should be as memorable
              as the flavours.
            </p>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#111111]/75">
              Conceived as an experimental fast-food lab by Juice Creation, BURNT. rejects sterile
              menus and polite packaging in favour of high-contrast type, blistered crusts, and
              deliberate attitude.
            </p>

            <div className="mt-8 pt-6 border-t border-[#111111]/20 flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-widest text-[#111111]/80">
              <span>EXPERIMENTAL CONCEPT</span>
              <span aria-hidden="true">/</span>
              <span>JUICE CREATION STUDIO</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
