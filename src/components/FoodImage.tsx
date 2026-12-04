import {useState} from 'react';
import {Flame} from 'lucide-react';
import {MEDIA_ASSETS, MediaAssetKey} from '../data/media';

interface FoodImageProps {
  assetKey: MediaAssetKey;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

export function FoodImage({
  assetKey,
  className = '',
  imgClassName = '',
  eager = false,
}: FoodImageProps) {
  const asset = MEDIA_ASSETS[assetKey];
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={asset.alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#181818] border border-white/10 p-6 text-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(244,81,30,0.22),transparent_65%)]"
        />
        <Flame className="relative w-8 h-8 text-[#F4511E] mb-3" />
        <span className="relative font-display text-2xl tracking-wide text-[#F3EBDD]">
          {asset.fallbackLabel}
        </span>
        <span className="relative mt-1 font-mono text-[11px] uppercase tracking-widest text-[#F3EBDD]/60">
          BURNT. STUDIO PLATE
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#141414] ${className}`}>
      <img
        src={asset.src}
        alt={asset.alt}
        referrerPolicy="no-referrer"
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
