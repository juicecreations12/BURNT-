import {useEffect, useState} from 'react';
import {Menu, ShoppingBag, X} from 'lucide-react';
import {useCart} from '../context/CartContext';

interface NavbarProps {
  onReplayIntro: () => void;
}

const NAV_LINKS = [
  {href: '#menu', label: 'Menu'},
  {href: '#story', label: 'Our Story'},
  {href: '#builder', label: 'Build Your Burger'},
  {href: '#experience', label: 'The Craft'},
];

export function Navbar({onReplayIntro}: NavbarProps) {
  const {itemCount, openCart} = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#111111]/95 backdrop-blur-sm border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-3xl sm:text-4xl tracking-tight text-[#F3EBDD] hover:text-[#F4511E] transition-colors whitespace-nowrap shrink-0"
        >
          BURNT<span className="text-[#F4511E]">.</span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#F3EBDD]/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#DFFF35] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#DFFF35] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action (Cart) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping cart with ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
            className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#F4511E] text-[#111111] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#DFFF35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Cart</span>
            <span className="tabular-nums">({itemCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-white/15 text-[#F3EBDD] hover:border-[#DFFF35] hover:text-[#DFFF35] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 bg-[#111111] px-5 py-6 flex flex-col gap-4"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-display text-3xl uppercase tracking-wide text-[#F3EBDD] hover:text-[#F4511E] py-1"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onReplayIntro();
              }}
              className="font-mono text-xs uppercase tracking-widest text-[#DFFF35] hover:underline py-2 cursor-pointer"
            >
              Replay Opening Sequence
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
