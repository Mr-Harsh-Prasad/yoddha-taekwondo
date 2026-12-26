export interface BeltTheme {
  id: string;
  beltName: string;
  bg: string;
  accent: string;
  accent2: string;
  text: string;
  isLight: boolean;
  /** CSS gradient layer for pure GPU opacity crossfade */
  gradient: string;
  /** Top progress bar belt stripe gradient */
  stripeGradient: string;
  ringColor: string;
  speedLineColor: string;
}

export interface TunnelChapter {
  id: string;
  number: string;
  label: string;
  shortLabel: string;
  theme: 'dark' | 'light';
  belt: BeltTheme;
}

/**
 * 6-stage belt-color morphing manifest for `/` Fixed-Window Z-Axis Tunnel.
 * Exact palettes:
 * - S1 White:     #F5F3EE bg, #DC2626 red, #D4A017 gold (dark text)
 * - S2 Yellow:    #FACC15 bg, #1D4ED8 blue, #EC4899 pink (navy #0F172A text)
 * - S3 Green:     #065F46 bg, #B45309 bronze-brown, #FEFCE8 ivory
 * - S4 Blue:      #0F172A bg, #38BDF8 cyan, #F1F5F9 silver
 * - S5 Red/Brown: #7F1D1D bg, #291512 espresso, #F59E0B gold
 * - S6 Black:     #09090B bg, #EAB308 gold, #FAFAFA white
 */
export const TUNNEL_CHAPTERS: readonly TunnelChapter[] = [
  {
    id: 'top',
    number: '01',
    label: 'Hero',
    shortLabel: 'White Belt',
    theme: 'light',
    belt: {
      id: 'white',
      beltName: 'White Belt',
      bg: '#F5F3EE',
      accent: '#DC2626',
      accent2: '#D4A017',
      text: '#0F172A',
      isLight: true,
      gradient:
        'radial-gradient(ellipse 80% 60% at 86% 12%, rgba(220,38,38,0.16) 0%, transparent 62%), radial-gradient(ellipse 70% 55% at 10% 88%, rgba(212,160,23,0.22) 0%, transparent 65%), linear-gradient(155deg, #F5F3EE 0%, #EFEBE2 55%, #E7E1D3 100%)',
      stripeGradient: 'linear-gradient(90deg, #F5F3EE 0%, #DC2626 52%, #D4A017 100%)',
      ringColor: 'rgba(220,38,38,0.22)',
      speedLineColor: 'rgba(220,38,38,0.38)',
    },
  },
  {
    id: 'about',
    number: '02',
    label: 'About',
    shortLabel: 'Yellow Belt',
    theme: 'light',
    belt: {
      id: 'yellow',
      beltName: 'Yellow Belt',
      bg: '#FACC15',
      accent: '#1D4ED8',
      accent2: '#EC4899',
      text: '#0F172A',
      isLight: true,
      gradient:
        'radial-gradient(ellipse 75% 60% at 14% 16%, rgba(29,78,216,0.22) 0%, transparent 60%), radial-gradient(ellipse 75% 60% at 88% 82%, rgba(236,72,153,0.24) 0%, transparent 62%), linear-gradient(155deg, #FDE047 0%, #FACC15 55%, #EAB308 100%)',
      stripeGradient: 'linear-gradient(90deg, #FACC15 0%, #1D4ED8 55%, #EC4899 100%)',
      ringColor: 'rgba(29,78,216,0.28)',
      speedLineColor: 'rgba(29,78,216,0.42)',
    },
  },
  {
    id: 'coach',
    number: '03',
    label: 'Coach & Achievements',
    shortLabel: 'Green Belt',
    theme: 'dark',
    belt: {
      id: 'green',
      beltName: 'Green Belt',
      bg: '#065F46',
      accent: '#B45309',
      accent2: '#FEFCE8',
      text: '#FEFCE8',
      isLight: false,
      gradient:
        'radial-gradient(ellipse 78% 60% at 84% 18%, rgba(180,83,9,0.42) 0%, transparent 62%), radial-gradient(ellipse 70% 55% at 14% 86%, rgba(254,252,232,0.12) 0%, transparent 65%), linear-gradient(155deg, #065F46 0%, #064E3B 55%, #04392B 100%)',
      stripeGradient: 'linear-gradient(90deg, #065F46 0%, #B45309 62%, #FEFCE8 100%)',
      ringColor: 'rgba(254,252,232,0.20)',
      speedLineColor: 'rgba(245,158,11,0.42)',
    },
  },
  {
    id: 'affiliations',
    number: '04',
    label: 'Affiliations',
    shortLabel: 'Blue Belt',
    theme: 'dark',
    belt: {
      id: 'blue',
      beltName: 'Blue Belt',
      bg: '#0F172A',
      accent: '#38BDF8',
      accent2: '#F1F5F9',
      text: '#F1F5F9',
      isLight: false,
      gradient:
        'radial-gradient(ellipse 78% 62% at 20% 16%, rgba(56,189,248,0.28) 0%, transparent 60%), radial-gradient(ellipse 68% 54% at 85% 84%, rgba(241,245,249,0.10) 0%, transparent 62%), linear-gradient(155deg, #0F172A 0%, #10203E 58%, #091122 100%)',
      stripeGradient: 'linear-gradient(90deg, #0F172A 0%, #38BDF8 58%, #F1F5F9 100%)',
      ringColor: 'rgba(56,189,248,0.28)',
      speedLineColor: 'rgba(56,189,248,0.48)',
    },
  },
  {
    id: 'reviews',
    number: '05',
    label: 'Reviews & Location',
    shortLabel: 'Red/Brown Belt',
    theme: 'dark',
    belt: {
      id: 'red-brown',
      beltName: 'Red / Brown Belt',
      bg: '#7F1D1D',
      accent: '#291512',
      accent2: '#F59E0B',
      text: '#FEF3C7',
      isLight: false,
      gradient:
        'radial-gradient(ellipse 76% 58% at 82% 14%, rgba(245,158,11,0.26) 0%, transparent 60%), radial-gradient(ellipse 80% 60% at 15% 86%, rgba(41,21,18,0.78) 0%, transparent 68%), linear-gradient(155deg, #7F1D1D 0%, #561614 55%, #291512 100%)',
      stripeGradient: 'linear-gradient(90deg, #291512 0%, #7F1D1D 52%, #F59E0B 100%)',
      ringColor: 'rgba(245,158,11,0.28)',
      speedLineColor: 'rgba(245,158,11,0.48)',
    },
  },
  {
    id: 'gallery',
    number: '06',
    label: 'Photos & Hall',
    shortLabel: 'Gallery',
    theme: 'dark',
    belt: {
      id: 'gallery',
      beltName: 'Gallery',
      bg: '#18181B',
      accent: '#F59E0B',
      accent2: '#A99BEA',
      text: '#FAFAFA',
      isLight: false,
      gradient:
        'radial-gradient(ellipse 74% 58% at 18% 18%, rgba(169,155,234,0.22) 0%, transparent 62%), radial-gradient(ellipse 74% 56% at 84% 82%, rgba(245,158,11,0.18) 0%, transparent 64%), linear-gradient(160deg, #27272A 0%, #18181B 55%, #0F0F12 100%)',
      stripeGradient: 'linear-gradient(90deg, #27272A 0%, #A99BEA 54%, #F59E0B 100%)',
      ringColor: 'rgba(169,155,234,0.26)',
      speedLineColor: 'rgba(169,155,234,0.42)',
    },
  },
  {
    id: 'cta',
    number: '07',
    label: 'Start Training',
    shortLabel: 'Black Belt',
    theme: 'dark',
    belt: {
      id: 'black',
      beltName: 'Black Belt',
      bg: '#09090B',
      accent: '#EAB308',
      accent2: '#FAFAFA',
      text: '#FAFAFA',
      isLight: false,
      gradient:
        'radial-gradient(ellipse 74% 58% at 50% 18%, rgba(234,179,8,0.22) 0%, transparent 62%), radial-gradient(ellipse 68% 50% at 50% 90%, rgba(250,250,250,0.08) 0%, transparent 64%), linear-gradient(180deg, #09090B 0%, #111114 55%, #050506 100%)',
      stripeGradient: 'linear-gradient(90deg, #09090B 0%, #EAB308 60%, #FAFAFA 100%)',
      ringColor: 'rgba(234,179,8,0.28)',
      speedLineColor: 'rgba(234,179,8,0.48)',
    },
  },
] as const;

export const TUNNEL_JUMP_EVENT = 'yoddha:tunnel-jump';
export const TUNNEL_STATE_EVENT = 'yoddha:tunnel-state';

export interface TunnelStateDetail {
  activeIndex: number;
  activeId: string;
  theme: 'dark' | 'light';
  progress: number;
  inTunnel: boolean;
}

/**
 * Dispatches a jump request handled by `DepthZoomTunnel`.
 */
export function requestTunnelJump(id: string): void {
  if (typeof window === 'undefined') return;
  const cleanId = id.replace(/^#/, '');
  window.dispatchEvent(new CustomEvent(TUNNEL_JUMP_EVENT, { detail: cleanId }));
}
