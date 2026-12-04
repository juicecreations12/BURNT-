import {computeAlphaTrimBounds, computeEdgeBackdropMask} from './cutoutMath';

export interface CutoutOptions {
  /** Optional crop factor from top (e.g. 0.74 crops bottom 26% cleanly) */
  cropBottomRatio?: number;
  /** Optional crop factor from top start (0 to 1) */
  cropTopRatio?: number;
  /** Max processing width for fast mobile-friendly cutout generation */
  maxWidth?: number;
  /** Also clear enclosed pure neutral white regions (e.g. center holes of sliced jalapeno rings) */
  removeInteriorPureWhite?: boolean;
}

const cutoutCache = new Map<string, Promise<string>>();

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

/**
 * Converts a studio white-background food photograph into a crisp, halo-free
 * transparent PNG data URL cropped tightly to the food silhouette.
 */
export function createTransparentFoodCutout(
  src: string,
  options: CutoutOptions = {},
): Promise<string> {
  const cacheKey = `${src}|${options.cropTopRatio ?? 0}|${options.cropBottomRatio ?? 1}|${options.maxWidth ?? 560}|${options.removeInteriorPureWhite ? 1 : 0}`;
  const cached = cutoutCache.get(cacheKey);
  if (cached) return cached;

  const task = (async () => {
    const img = await loadImageElement(src);
    const maxWidth = options.maxWidth ?? 560;
    const scale = Math.min(1, maxWidth / img.naturalWidth);
    const width = Math.max(1, Math.round(img.naturalWidth * scale));

    const cropTop = Math.max(0, Math.min(0.95, options.cropTopRatio ?? 0));
    const cropBottom = Math.max(cropTop + 0.05, Math.min(1, options.cropBottomRatio ?? 1));
    const srcY = Math.round(img.naturalHeight * cropTop);
    const srcH = Math.max(1, Math.round(img.naturalHeight * (cropBottom - cropTop)));
    const height = Math.max(1, Math.round(srcH * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', {willReadFrequently: true});
    if (!ctx) return src;

    ctx.drawImage(img, 0, srcY, img.naturalWidth, srcH, 0, 0, width, height);
    const imageData = ctx.getImageData(0, 0, width, height);
    const {data} = imageData;

    const bgMask = computeEdgeBackdropMask(data, width, height);

    if (options.removeInteriorPureWhite) {
      for (let i = 0; i < bgMask.length; i++) {
        if (bgMask[i] === 1) continue;
        const p = i * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const min = Math.min(r, g, b);
        const chroma = Math.max(r, g, b) - min;
        if (min >= 235 && chroma <= 14) {
          bgMask[i] = 1;
        }
      }
    }

    // Clear exterior studio background
    for (let i = 0; i < bgMask.length; i++) {
      if (bgMask[i] === 1) {
        data[i * 4 + 3] = 0;
      }
    }

    // Smooth 1px edge feather & white-fringe attenuation on dark carbon backgrounds
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const idx = y * width + x;
        if (bgMask[idx] === 1) continue;

        let bgNeighbors = 0;
        if (bgMask[idx - 1] === 1) bgNeighbors++;
        if (bgMask[idx + 1] === 1) bgNeighbors++;
        if (bgMask[idx - width] === 1) bgNeighbors++;
        if (bgMask[idx + width] === 1) bgNeighbors++;

        if (bgNeighbors > 0) {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const min = Math.min(r, g, b);
          const chroma = Math.max(r, g, b) - min;

          // If edge pixel is pale/light from studio bounce, fade alpha & warm-darken slightly
          if (min > 155 && chroma < 45) {
            data[p + 3] = Math.round(255 * Math.max(0.18, 1 - bgNeighbors * 0.24));
            data[p] = Math.round(r * 0.72);
            data[p + 1] = Math.round(g * 0.68);
            data[p + 2] = Math.round(b * 0.64);
          } else if (bgNeighbors >= 2) {
            data[p + 3] = 210;
          }
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);

    const bounds = computeAlphaTrimBounds(data, width, height, 18);
    if (!bounds) {
      return canvas.toDataURL('image/png');
    }

    const pad = 2;
    const tx = Math.max(0, bounds.minX - pad);
    const ty = Math.max(0, bounds.minY - pad);
    const tw = Math.min(width - tx, bounds.width + pad * 2);
    const th = Math.min(height - ty, bounds.height + pad * 2);

    const trimmed = document.createElement('canvas');
    trimmed.width = tw;
    trimmed.height = th;
    const tCtx = trimmed.getContext('2d');
    if (!tCtx) {
      return canvas.toDataURL('image/png');
    }
    tCtx.drawImage(canvas, tx, ty, tw, th, 0, 0, tw, th);
    return trimmed.toDataURL('image/png');
  })().catch(() => src);

  cutoutCache.set(cacheKey, task);
  return task;
}
