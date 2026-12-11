import React from 'react';
import {
  AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import { loadFont as loadSans } from '@remotion/google-fonts/Inter';
import { loadFont as loadSerif } from '@remotion/google-fonts/PlayfairDisplay';

/**
 * Shared pieces for the WearWise Instagram stories (1080×1920, 30 fps), in the app's
 * own palette: warm ivory ground, charcoal type, muted olive, a terracotta dot.
 * Text stays inside Instagram's safe area (y 250–1650).
 */
export type Lang = 'az' | 'en';

export const sans = loadSans('normal', { weights: ['400', '500', '600', '700', '800'], subsets: ['latin', 'latin-ext'] }).fontFamily;
export const serif = loadSerif('normal', { weights: ['500', '600', '700'], subsets: ['latin', 'latin-ext'] }).fontFamily;

export const BG = '#F6F4EF';
export const INK = '#242722';
export const MUTED = '#6E6C64';
export const OLIVE = '#4B5641';
export const OLIVE_SOFT = '#E9ECE4';
export const TERRA = '#B7694A';
export const SAND = '#E6DFD3';
export const LINE = '#E4E0D8';
export const OLIVE_GRAD = 'linear-gradient(135deg, #6C7556, #474E3A)';

export const W = 1080;
export const H = 1920;
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);

export const useSpr = (delay: number, damping = 16, mass = 0.8) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, mass } });
};

/** 0→1 over [from, from+len] with the house easing. */
export const useIn = (from: number, len = 16) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [from, from + len], [0, 1], { ...clamp, easing: ease });
};

/** Visible between `from` and `to` (local frames) with short fades at both ends. */
export const useWindow = (from: number, to: number, fade = 10) => {
  const frame = useCurrentFrame();
  return Math.min(
    interpolate(frame, [from, from + fade], [0, 1], clamp),
    interpolate(frame, [to - fade, to], [1, 0], clamp),
  );
};

/* ───────── ground ───────── */

export const Ground: React.FC = () => {
  const frame = useCurrentFrame();
  const d = Math.sin(frame / 50) * 36;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #FBF9F4 0%, ${BG} 55%, #EFEAE0 100%)`, fontFamily: sans }}>
      <div style={{ position: 'absolute', width: 1100, height: 1100, borderRadius: '50%', left: -560 + d, top: -420,
        background: 'radial-gradient(circle, rgba(104,112,90,0.16) 0%, rgba(104,112,90,0) 65%)' }} />
      <div style={{ position: 'absolute', width: 1200, height: 1200, borderRadius: '50%', right: -600 - d, bottom: -460,
        background: 'radial-gradient(circle, rgba(183,105,74,0.13) 0%, rgba(183,105,74,0) 65%)' }} />
    </AbsoluteFill>
  );
};

/* ───────── the mark ───────── */

export const Mark: React.FC<{ size: number; radius?: number; shadow?: boolean }> = ({ size, radius = 0.22, shadow }) => (
  <Img src={staticFile('icon.png')} style={{
    width: size, height: size, borderRadius: size * radius, display: 'block',
    boxShadow: shadow ? '0 40px 90px rgba(36,39,34,0.16)' : '0 6px 18px rgba(36,39,34,0.10)',
  }} />
);

/* ───────── type ───────── */

export const Kicker: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14, padding: '12px 26px', borderRadius: 999,
    background: 'white', boxShadow: '0 8px 24px rgba(36,39,34,0.07)', fontSize: 28, fontWeight: 700,
    letterSpacing: 2.4, textTransform: 'uppercase', color: MUTED }}>
    <span style={{ width: 14, height: 14, borderRadius: 7, background: TERRA }} />
    {children}
  </div>
);

export const Title: React.FC<{ children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> = ({ children, size = 84, color = INK, style }) => (
  <div style={{ fontFamily: serif, fontWeight: 600, fontSize: size, lineHeight: 1.08, letterSpacing: -1.5, color, ...style }}>
    {children}
  </div>
);

/** Kicker + serif headline at the top of the frame for one step of a story. */
export const StepCaption: React.FC<{ kicker: string; title: string; from: number; to: number }> = ({ kicker, title, from, to }) => {
  const frame = useCurrentFrame();
  const o = useWindow(from, to, 12);
  const y = interpolate(frame, [from, from + 16], [26, 0], { ...clamp, easing: ease });
  return (
    <div style={{ position: 'absolute', top: 250, left: 70, right: 70, textAlign: 'center', opacity: o, transform: `translateY(${y}px)` }}>
      <Kicker>{kicker}</Kicker>
      <Title size={78} style={{ marginTop: 26 }}>{title}</Title>
    </div>
  );
};

/* ───────── phone ───────── */

export const PW = 740;
export const PH = 1180;

/** A phone that rises in at `enter` and drops out at `exit` (local frames). */
export const Phone: React.FC<{ enter: number; exit: number; top?: number; children: React.ReactNode }> = ({ enter, exit, top = 560, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inn = spring({ frame: frame - enter, fps, config: { damping: 17, mass: 0.8 } });
  const out = interpolate(frame, [exit - 14, exit + 4], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{
      position: 'absolute', left: (W - PW) / 2, top, width: PW, height: PH, borderRadius: 92, padding: 16,
      background: '#1C1E1A', boxShadow: '0 50px 110px rgba(36,39,34,0.26)',
      transform: `translateY(${(1 - inn) * 1100 + out * 1300}px)`,
    }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 78, overflow: 'hidden', background: BG, fontFamily: sans }}>
        {children}
        <div style={{ position: 'absolute', top: 20, left: '50%', marginLeft: -66, width: 132, height: 38, borderRadius: 19, background: '#1C1E1A', zIndex: 50 }} />
      </div>
    </div>
  );
};

/** One screen inside the phone, shown between `from` and `to`. */
export const Screen: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const o = useWindow(from, to, 10);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const AppHeader: React.FC<{ title: string }> = ({ title }) => (
  <div style={{ padding: '96px 40px 18px', display: 'flex', alignItems: 'center', gap: 18 }}>
    <Mark size={58} />
    <div style={{ fontFamily: serif, fontSize: 42, fontWeight: 600, color: INK }}>{title}</div>
  </div>
);

export const Chip: React.FC<{ on?: boolean; children: React.ReactNode; size?: number }> = ({ on, children, size = 26 }) => (
  <div style={{ padding: `${size * 0.42}px ${size * 0.85}px`, borderRadius: 999, fontSize: size, fontWeight: 600,
    background: on ? OLIVE_GRAD : 'white', color: on ? 'white' : INK, border: on ? 'none' : `2px solid ${LINE}`, whiteSpace: 'nowrap' }}>
    {children}
  </div>
);

/** A product tile: photo, title, price, rating. */
export const Product: React.FC<{ img: string; title: string; price: string; rating?: string; w: number; h: number; style?: React.CSSProperties }> = ({ img, title, price, rating = '4.8', w, h, style }) => (
  <div style={{ width: w, background: 'white', borderRadius: 30, overflow: 'hidden', boxShadow: '0 10px 30px rgba(36,39,34,0.08)', ...style }}>
    <Img src={staticFile(img)} style={{ width: w, height: h, objectFit: 'cover', display: 'block' }} />
    <div style={{ padding: '16px 20px 20px' }}>
      <div style={{ fontSize: 25, fontWeight: 600, color: INK, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</div>
      <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 27, fontWeight: 800, color: OLIVE }}>{price}</span>
        <span style={{ fontSize: 22, fontWeight: 600, color: MUTED }}>★ {rating}</span>
      </div>
    </div>
  </div>
);

/* ───────── end card ───────── */

export const EndCard: React.FC<{ from: number; tagline: string; free: string; tap: string }> = ({ from, tagline, free, tap }) => {
  const frame = useCurrentFrame();
  const card = useSpr(from, 13);
  const name = useSpr(from + 10);
  const line = useSpr(from + 18);
  const pill = useSpr(from + 28);
  const arrow = Math.sin((frame - from) / 7) * 10;
  if (frame < from) return null;
  return (
    <AbsoluteFill style={{ alignItems: 'center' }}>
      <div style={{ marginTop: 330, transform: `scale(${0.6 + card * 0.4})`, opacity: card }}>
        <Mark size={300} shadow />
      </div>
      <Title size={104} style={{ marginTop: 56, opacity: name, transform: `translateY(${(1 - name) * 30}px)` }}>WearWise AI</Title>
      <div style={{ marginTop: 16, fontSize: 44, fontWeight: 500, color: MUTED, textAlign: 'center', padding: '0 90px',
        opacity: line, transform: `translateY(${(1 - line) * 24}px)` }}>{tagline}</div>
      <div style={{ marginTop: 44, padding: '18px 40px', borderRadius: 999, background: OLIVE_GRAD, color: 'white',
        fontSize: 36, fontWeight: 700, opacity: pill, transform: `scale(${0.8 + pill * 0.2})` }}>{free}</div>
      {/* lower middle stays clear for the Link sticker */}
      <div style={{ position: 'absolute', top: 1500, width: '100%', textAlign: 'center', fontSize: 34, fontWeight: 600, color: INK, opacity: pill }}>
        <div style={{ transform: `translateY(${arrow}px)`, fontSize: 46, color: TERRA }}>↓</div>
        {tap}
      </div>
    </AbsoluteFill>
  );
};

export const Check: React.FC<{ size?: number; p?: number }> = ({ size = 44, p = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 44 44">
    <circle cx="22" cy="22" r="22" fill={OLIVE} opacity={p} />
    <path d="M13 22.5l6 6 12-13" fill="none" stroke="white" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"
      pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
  </svg>
);
