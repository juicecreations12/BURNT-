export interface BoundingBox {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  width: number;
  height: number;
}

/**
 * Identifies neutral white/off-white studio backdrop and faint neutral contact shadows
 * while preserving warm/saturated food textures (bun crust, charred beef, cheese, tomato, greens).
 */
export function isStudioBackdropPixel(r: number, g: number, b: number): boolean {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const chroma = max - min;
  const avg = (r + g + b) / 3;

  // Bright studio white / off-white
  if (min >= 220 && chroma <= 28) {
    return true;
  }

  // Pale warm-tinted bounce shadow on white studio table (e.g. under red tomato)
  if (min >= 194 && avg >= 206 && chroma <= 34) {
    return true;
  }

  // Faint neutral grey studio shadow on white lightbox
  if (min >= 178 && chroma <= 14) {
    return true;
  }

  return false;
}

/**
 * Flood-fills from all image borders through contiguous studio backdrop pixels
 * and returns a Uint8Array mask where 1 = background to remove, 0 = foreground food.
 */
export function computeEdgeBackdropMask(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
): Uint8Array {
  const total = width * height;
  const visited = new Uint8Array(total);
  const isBg = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const tryEnqueue = (x: number, y: number) => {
    const idx = y * width + x;
    if (visited[idx]) return;
    visited[idx] = 1;
    const p = idx * 4;
    if (isStudioBackdropPixel(rgba[p], rgba[p + 1], rgba[p + 2])) {
      isBg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < width; x++) {
    tryEnqueue(x, 0);
    if (height > 1) tryEnqueue(x, height - 1);
  }
  for (let y = 1; y < height - 1; y++) {
    tryEnqueue(0, y);
    if (width > 1) tryEnqueue(width - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx - x) / width;

    if (x > 0) tryEnqueue(x - 1, y);
    if (x + 1 < width) tryEnqueue(x + 1, y);
    if (y > 0) tryEnqueue(x, y - 1);
    if (y + 1 < height) tryEnqueue(x, y + 1);
  }

  return isBg;
}

/**
 * Finds the tight bounding box enclosing all non-transparent pixels (alpha > threshold).
 */
export function computeAlphaTrimBounds(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  alphaThreshold = 14,
): BoundingBox | null {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const alpha = rgba[(y * width + x) * 4 + 3];
      if (alpha > alphaThreshold) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    return null;
  }

  return {
    minX,
    minY,
    maxX,
    maxY,
    width: maxX - minX + 1,
    height: maxY - minY + 1,
  };
}
