import {useCallback, useEffect, useState} from 'react';
import {CartProvider} from './context/CartContext';
import {IntroSequence} from './components/IntroSequence';
import {Navbar} from './components/Navbar';
import {Hero} from './components/Hero';
import {BrandIntro} from './components/BrandIntro';
import {MenuSection} from './components/MenuSection';
import {SignatureExperience} from './components/SignatureExperience';
import {BurgerBuilder} from './components/BurgerBuilder';
import {BrandStory} from './components/BrandStory';
import {FinalCTA} from './components/FinalCTA';
import {Footer} from './components/Footer';
import {CartDrawer} from './components/CartDrawer';
import {CheckoutModal} from './components/CheckoutModal';

const INTRO_SESSION_KEY = 'burnt_intro_played_v1';

function shouldShowIntroInitially(): boolean {
  if (typeof window === 'undefined') return false;

  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') {
    return false;
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }

  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== 'true';
  } catch {
    return true;
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => shouldShowIntroInitially());
  const [introRunId, setIntroRunId] = useState<number>(1);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // Ignore restricted sessionStorage
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
    setIntroRunId((n) => n + 1);
    setShowIntro(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = showIntro ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  return (
    <CartProvider>
      <div className="min-h-screen bg-[#111111] text-[#F3EBDD]">
        <IntroSequence key={introRunId} isOpen={showIntro} onComplete={handleIntroComplete} />

        <Navbar onReplayIntro={handleReplayIntro} />

        <main>
          <Hero onReplayIntro={handleReplayIntro} />
          <BrandIntro />
          <MenuSection />
          <SignatureExperience />
          <BurgerBuilder />
          <BrandStory />
          <FinalCTA />
        </main>

        <Footer onReplayIntro={handleReplayIntro} />

        <CartDrawer />
        <CheckoutModal />
      </div>
    </CartProvider>
  );
}
