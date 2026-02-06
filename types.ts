
export enum CurveType {
  QUADRATIC = 'QUADRATIC',
  LINEAR = 'LINEAR',
  EXPONENTIAL = 'EXPONENTIAL',
  S_CURVE = 'S-CURVE'
}

export interface CurveParameters {
  a: number;
  k: number;
  d: number;
  c: number;
}

export interface OklchColor {
  l: number; // 0-1
  c: number; // 0-0.4 approx
  h: number; // 0-360
  hex: string;
}

export interface ColorFamily {
  id: string;
  name: string;
  baseHex: string;
  numShades: number;
  curveType: CurveType;
  params: CurveParameters;
  lockedChannels: {
    l: boolean;
    c: boolean;
    h: boolean;
  };
}
