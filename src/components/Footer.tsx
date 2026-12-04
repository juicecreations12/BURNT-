interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({onReplayIntro}: FooterProps) {
  return (
    <footer className="bg-[#111111] text-[#F3EBDD] py-14 sm:py-16">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Mark */}
          <div className="md:col-span-5">
            <div className="font-display text-5xl sm:text-6xl leading-none tracking-tight text-[#F3EBDD]">
              BURNT<span className="text-[#F4511E]">.</span>
            </div>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.24em] text-[#DFFF35]">
              NOT MADE TO BEHAVE.
            </p>
            <p className="mt-4 max-w-sm text-sm text-[#F3EBDD]/65 leading-relaxed">
              Fictional experimental burger brand and interactive ordering prototype. No real
              restaurants, physical locations, or commercial transactions operate on this site.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#F3EBDD]/50">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#menu" className="hover:text-[#F4511E] transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#F4511E] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#builder" className="hover:text-[#F4511E] transition-colors">
                  Build Your Burger
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="hover:text-[#DFFF35] transition-colors cursor-pointer"
                >
                  Replay Intro Sequence
                </button>
              </li>
            </ul>
          </div>

          {/* Social Placeholders */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#F3EBDD]/50">
              Social (Concept Placeholders)
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F3EBDD]/80">
              <li>Instagram — Concept Feed</li>
              <li>TikTok — Kitchen Clips</li>
              <li>X — Studio Notes</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-[#F3EBDD]/60">
          <span>© 2026 BURNT. Fictional Brand Concept</span>
          <span className="text-[#F3EBDD]">
            WE BUILD WHAT&apos;S NEXT · A digital brand experience by{' '}
            <strong className="text-[#F4511E]">JUICE CREATION</strong>
          </span>
        </div>
      </div>
    </footer>
  );
}
