import { useWindowDimensions } from 'react-native';
/**
 * SleepTide design tokens.
 * Identity: "midnight calm" — deep indigo #1B2140, lavender #A78BFA,
 * moon cream #F6F1E7 on dark navy surfaces. Display face Playfair
 * Display (700/800) via @expo-google-fonts/playfair-display — a serif,
 * deliberately unlike WaterWise (Outfit, teal, light ground, top
 * segmented control, wave circle). SleepTide uses a flat dark bottom
 * tab bar and a vertical night timeline home. Refresh motif: a moon
 * filling with light.
 */
export const palette = {
  ground: '#12162E', groundDeep: '#0C0F22',
  indigo: '#1B2140', indigoDeep: '#141832', surface: '#232A4D', surfaceSoft: '#2B3358',
  lavender: '#A78BFA', lavenderDeep: '#8B6FE8', lavenderSoft: '#3A3465',
  cream: '#F6F1E7', creamSoft: '#E9E2D2',
  ink: '#F6F1E7', inkSoft: '#C9C4DC', inkLight: '#8E8AA8',
  ok: '#7ED6A5', okSoft: '#1E3D33', warn: '#F2C879', warnSoft: '#4A3A1E',
  error: '#FF9B94', errorSoft: '#4A2326', success: '#7ED6A5', successSoft: '#1E3D33',
  body: '#C9C4DC', muted: '#454B73', line: 'rgba(167, 139, 250, 0.22)',
  glass: 'rgba(35, 42, 77, 0.72)', glassStrong: 'rgba(35, 42, 77, 0.94)',
  sheet: 'rgba(27, 33, 64, 0.97)', aurora: ['#12162E', '#1B2140', '#2B3358'] as const,
  teal: '#A78BFA', tealDeep: '#F6F1E7', tealSoft: '#3A3465',
  aqua: '#A78BFA', aquaDeep: '#C4B0FF', aquaSoft: '#2B3358',
  mist: '#232A4D', mistCard: '#1E2447', plum: '#A78BFA', plumDeep: '#8B6FE8', plumSoft: '#3A3465',
  peach: '#F2C879', peachDeep: '#D9A94E', peachSoft: '#4A3A1E',
} as const;
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const radii = { sm: 12, md: 18, card: 28, sheet: 36, pill: 999, input: 22 } as const;
export const font = { display: 'PlayfairDisplay_700Bold', displayHeavy: 'PlayfairDisplay_800ExtraBold', bold: 'PlayfairDisplay_700Bold' } as const;
export const type = {
  display: { fontFamily: font.displayHeavy, fontSize: 36, lineHeight: 42, letterSpacing: 0.2 },
  displayWide: { fontFamily: font.displayHeavy, fontSize: 50, lineHeight: 56, letterSpacing: 0.2 },
  title: { fontFamily: font.display, fontSize: 24, lineHeight: 30, letterSpacing: 0.2 },
  subtitle: { fontSize: 17, lineHeight: 24, fontWeight: '700' as const },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' as const },
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '700' as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '600' as const, letterSpacing: 0.6 },
  label: { fontSize: 11, lineHeight: 14, fontWeight: '700' as const, letterSpacing: 1.1 },
} as const;
export const shadows = {
  card: { shadowColor: '#000000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.32, shadowRadius: 24, elevation: 6 },
  glow: { shadowColor: '#A78BFA', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 18, elevation: 8 },
  float: { shadowColor: '#000000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.22, shadowRadius: 12, elevation: 3 },
} as const;
export type Breakpoint = 'compact' | 'medium' | 'wide' | 'desktop';
export interface Responsive { breakpoint: Breakpoint; width: number; contentMaxWidth: number; pad: number; columns: number; twoPane: boolean; display: typeof type.display | typeof type.displayWide; }
export function useResponsive(): Responsive {
  const { width } = useWindowDimensions();
  if (width < 600) return { breakpoint: 'compact', width, contentMaxWidth: width, pad: 18, columns: 1, twoPane: false, display: type.display };
  if (width < 840) return { breakpoint: 'medium', width, contentMaxWidth: 620, pad: 24, columns: 2, twoPane: false, display: type.displayWide };
  if (width < 1280) return { breakpoint: 'wide', width, contentMaxWidth: 980, pad: 30, columns: 2, twoPane: true, display: type.displayWide };
  return { breakpoint: 'desktop', width, contentMaxWidth: 1080, pad: 36, columns: 3, twoPane: true, display: type.displayWide };
}
