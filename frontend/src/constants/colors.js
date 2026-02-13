/**
 * Centralized Color System
 * Premium Minimal Dark Luxury Theme
 * Colors: Pure Black, White, Soft Gray, Neon Blue
 */

export const COLORS = {
  black: '#000000',
  white: '#FFFFFF',
  gray_soft: '#A1A1AA',
  blue_neon: '#3B82F6',
  blue_neon_light: '#60A5FA',
  blue_neon_dark: '#1D4ED8',
};

export const ANIMATION_DURATIONS = {
  micro: '200ms',
  medium: '300ms',
  large: '400ms',
};

export const ANIMATION_DELAYS = {
  none: '0ms',
  sm: '100ms',
  md: '200ms',
  lg: '300ms',
};

export const ANIMATION_SCALES = {
  hover: 1.03,
  tap: 0.98,
  disabled: 1,
};

/**
 * Tailwind color class mappings for quick reference
 * Use these for className strings when you need theme colors
 */
export const BUTTON_VARIANTS = {
  primary: 'bg-neutral-white text-primary-900 hover:bg-neutral-white/90',
  secondary: 'bg-neutral-gray text-neutral-white hover:bg-neutral-gray/80',
  ghost: 'text-neutral-white hover:bg-white/10',
  danger: 'text-red-400 border border-red-400/30 hover:bg-red-400/10',
};

export const BADGE_COLORS = {
  primary: 'bg-primary-900/20 text-neutral-white border border-neutral-gray/30',
  accent: 'bg-neutral-gray/20 text-neutral-white border border-neutral-gray/40',
  neon: 'bg-neon-blue/20 text-neon-blue-light border border-neon-blue/40',
};

export const TEXT_COLORS = {
  primary: 'text-neutral-white',
  secondary: 'text-neutral-gray',
  accent: 'text-neon-blue',
  danger: 'text-red-400',
  success: 'text-emerald-400',
};

export const GLASS_VARIANTS = {
  subtle: 'backdrop-blur-md bg-black/40 border border-neutral-gray/20',
  premium: 'backdrop-blur-xl bg-black/50 border border-neutral-gray/30 shadow-lg',
  enhanced: 'backdrop-blur-xl bg-black/60 border border-neutral-gray/20 shadow-xl',
};

export const CHART_COLORS = {
  primary: COLORS.blue_neon,
  secondary: COLORS.gray_soft,
  text: COLORS.white,
  background: COLORS.black,
  grid: COLORS.gray_soft,
};
