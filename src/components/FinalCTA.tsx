import {ArrowUpRight} from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="bg-[#F4511E] text-[#111111] py-16 sm:py-24 border-b border-[#111111]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#111111]">
              06 · Final Call
            </p>
            <h2
              className="mt-3 font-display uppercase leading-[0.86] tracking-tight"
              style={{fontSize: 'clamp(3.5rem, 8.5vw, 7.5rem)', textWrap: 'balance'}}
            >
              GOT A LITTLE FIRE IN YOU?
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-5">
            <p className="text-lg sm:text-xl font-medium text-[#111111] lg:text-right">
              Your next favourite burger is waiting.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#menu"
                className="inline-flex items-center gap-2.5 px-6 py-4 bg-[#111111] text-[#F3EBDD] font-display text-xl sm:text-2xl uppercase tracking-wide hover:bg-[#DFFF35] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
              >
                <span>EXPLORE THE LINEUP.</span>
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
