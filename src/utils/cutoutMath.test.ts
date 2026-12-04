import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeAlphaTrimBounds,
  computeEdgeBackdropMask,
  isStudioBackdropPixel,
} from './cutoutMath';

test('isStudioBackdropPixel detects white/neutral shadows and preserves food colors', () => {
  assert.equal(isStudioBackdropPixel(255, 255, 255), true);
  assert.equal(isStudioBackdropPixel(238, 238, 240), true);
  assert.equal(isStudioBackdropPixel(200, 202, 204), true);

  // Browned beef / bun / tomato / lettuce / cheddar must be preserved
  assert.equal(isStudioBackdropPixel(72, 34, 22), false);
  assert.equal(isStudioBackdropPixel(215, 62, 42), false);
  assert.equal(isStudioBackdropPixel(96, 152, 45), false);
  assert.equal(isStudioBackdropPixel(245, 180, 32), false);
  // Bright interior sesame highlight surrounded by bun is NOT reachable from edge
  assert.equal(isStudioBackdropPixel(242, 224, 192), false);
});

test('computeEdgeBackdropMask removes exterior white without removing enclosed white sesame', () => {
  // 5x5 grid: white border, brown ring, white center pixel
  const w = 5;
  const h = 5;
  const rgba = new Uint8ClampedArray(w * h * 4);
  const setPixel = (x: number, y: number, r: number, g: number, b: number) => {
    const p = (y * w + x) * 4;
    rgba[p] = r;
    rgba[p + 1] = g;
    rgba[p + 2] = b;
    rgba[p + 3] = 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const onBorder = x === 0 || y === 0 || x === w - 1 || y === h - 1;
      const isCenter = x === 2 && y === 2;
      if (onBorder || isCenter) {
        setPixel(x, y, 255, 255, 255);
      } else {
        setPixel(x, y, 160, 82, 32); // Golden bun ring
      }
    }
  }

  const mask = computeEdgeBackdropMask(rgba, w, h);
  // Exterior corner removed
  assert.equal(mask[0], 1);
  // Bun ring kept
  assert.equal(mask[1 * w + 1], 0);
  // Enclosed center white pixel kept!
  assert.equal(mask[2 * w + 2], 0);
});

test('computeAlphaTrimBounds locates exact non-transparent bounds', () => {
  const w = 4;
  const h = 4;
  const rgba = new Uint8ClampedArray(w * h * 4);
  rgba[(1 * w + 1) * 4 + 3] = 255;
  rgba[(2 * w + 3) * 4 + 3] = 200;

  assert.deepEqual(computeAlphaTrimBounds(rgba, w, h), {
    minX: 1,
    minY: 1,
    maxX: 3,
    maxY: 2,
    width: 3,
    height: 2,
  });
});
