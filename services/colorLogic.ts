
import { formatHex, oklch } from 'culori';
import { CurveType, CurveParameters, OklchColor, ColorFamily } from '../types';

/**
 * Normalizes index i (0 to n-1) to 0-1 range.
 */
const normalize = (i: number, n: number) => i / (n - 1);

/**
 * Basic curve function: f(x) = a * x^k + c + d
 */
const calculateCurveValue = (x: number, params: CurveParameters): number => {
  return params.a * Math.pow(x, params.k) + params.c + params.d;
};

export const generateSpectrum = (family: ColorFamily): OklchColor[] => {
  const spectrum: OklchColor[] = [];
  const { numShades, baseHex, params } = family;

  // Get base OKLCH values
  const base = oklch(baseHex);
  if (!base) return [];

  const baseL = base.l ?? 0;
  const baseC = base.c ?? 0;
  const baseH = base.h ?? 0;

  // We find which shade index is closest to our base color to anchor it
  // In this generator, let's assume the middle index is roughly the anchor or we just apply the curve
  const anchorIdx = Math.floor(numShades / 2);

  for (let i = 0; i < numShades; i++) {
    const t = normalize(i, numShades);
    
    // Simple L curve: interpolate from dark to light
    // In a real app, this would be more complex math based on the specific CurveType
    const l = Math.max(0, Math.min(1, t)); 
    
    // Simple C curve: bell curve-ish peaking in the middle
    const c = baseC * (1 - Math.abs(t - 0.5) * 2 * (1 - params.a));
    
    // Simple H: stay constant or slight drift
    const h = (baseH + (t - 0.5) * 10) % 360;

    const hex = formatHex({ mode: 'oklch', l, c, h }) || '#000000';
    
    spectrum.push({ l, c, h, hex });
  }

  return spectrum;
};

export const getCssVariables = (spectrum: OklchColor[], name: string): string => {
  const slug = name.toLowerCase().replace(/\s+/g, '-');
  return spectrum
    .map((color, i) => `--color-${slug}-${(i + 1) * 100}: ${color.hex};`)
    .join('\n');
};
