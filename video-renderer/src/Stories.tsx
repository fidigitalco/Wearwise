import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { COPY } from './copy';
import {
  AppHeader, BG, Check, Chip, EndCard, Ground, INK, LINE, MUTED, Mark, OLIVE, OLIVE_GRAD, OLIVE_SOFT,
  Phone, Product, SAND, Screen, StepCaption, TERRA, Title, W, clamp, ease, serif, useIn, useSpr, useWindow,
  type Lang,
} from './kit';

/**
 * Four 15-second Instagram stories, one per highlight: About, Search, My style, Premium.
 * Shared timeline (30 fps): intro 0–84, three steps of 80 frames from 90, end card from 336.
 */
export const STORY_TOTAL = 450;
const STEP0 = 90;
const STEP = 80;
const STEPS_END = STEP0 + STEP * 3; // 330
const END_FROM = 336;
const at = (i: number) => STEP0 + i * STEP;

export type StoryProps = { lang: Lang };

/* ───────── shared intro ───────── */

const Intro: React.FC<{ title: string; sub?: string; to?: number }> = ({ title, sub, to = 84 }) => {
  const frame = useCurrentFrame();
  const card = useSpr(2, 13);
  const name = useSpr(16);
  const line = useSpr(28);
  const out = interpolate(frame, [to - 12, to], [1, 0], clamp);
  const lift = interpolate(frame, [to - 12, to], [0, -60], { ...clamp, easing: ease });
  if (frame > to) return null;
  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', opacity: out, transform: `translateY(${lift}px)` }}>
      <div style={{ transform: `scale(${0.6 + card * 0.4})`, opacity: card }}>
        <Mark size={260} shadow />
      </div>
      <Title size={112} style={{ marginTop: 60, textAlign: 'center', whiteSpace: 'pre-line',
        opacity: name, transform: `translateY(${(1 - name) * 30}px)` }}>{title}</Title>
      {sub ? (
        <div style={{ marginTop: 22, fontSize: 46, fontWeight: 500, color: MUTED,
          opacity: line, transform: `translateY(${(1 - line) * 24}px)` }}>{sub}</div>
      ) : null}
    </AbsoluteFill>
  );
};

const SectionLabel: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: MUTED, ...style }}>{children}</div>
);

/* ═════════ 1. About ═════════ */

const BEAT_PHOTOS = [
  ['style-minimal.jpg', 'style-classic.jpg', 'style-parisian_chic.jpg'],
  ['style-casual.jpg', 'style-old_money.jpg', 'style-coastal.jpg'],
  ['style-business.jpg', 'style-glam.jpg', 'style-edgy.jpg'],
];

const Beat: React.FC<{ i: number; k: string; t: string; open: string; inStock: string }> = ({ i, k, t, open, inStock }) => {
  const frame = useCurrentFrame();
  const from = at(i);
  const to = from + STEP;
  const o = useWindow(from, to, 12);
  if (frame < from - 2 || frame > to + 2) return null;
  const cards = [-1, 0, 1];
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <StepCaption kicker={`${k} · ${i + 1}/3`} title={t} from={from} to={to} />
      {cards.map((c, j) => {
        const p = interpolate(frame, [from + 4 + j * 5, from + 24 + j * 5], [0, 1], { ...clamp, easing: ease });
        const drift = interpolate(frame, [from, to], [0, -24]);
        const rot = c * 8 * p;
        const x = W / 2 - 220 + c * 270 * p;
        const front = c === 0;
        return (
          <div key={j} style={{ position: 'absolute', left: x, top: 760 + Math.abs(c) * 60 + drift, width: 440, height: 640,
            borderRadius: 36, overflow: 'hidden', zIndex: front ? 2 : 1, opacity: p,
            transform: `rotate(${rot}deg) translateY(${(1 - p) * 120}px)`, boxShadow: '0 30px 70px rgba(36,39,34,0.22)', background: SAND }}>
            <Img src={staticFile(BEAT_PHOTOS[i][j])} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {front && i === 2 ? (
              <div style={{ position: 'absolute', left: 24, right: 24, bottom: 24, padding: '18px 0', borderRadius: 999,
                background: OLIVE_GRAD, color: 'white', fontSize: 28, fontWeight: 700, textAlign: 'center',
                opacity: interpolate(frame, [from + 30, from + 42], [0, 1], clamp) }}>{open}</div>
            ) : null}
            {front && i === 0 ? (
              <div style={{ position: 'absolute', left: 20, top: 20, display: 'flex', gap: 10,
                opacity: interpolate(frame, [from + 28, from + 40], [0, 1], clamp) }}>
                <Chip on size={22}>M</Chip><Chip size={22}>≤ 200</Chip>
              </div>
            ) : null}
            {front && i === 1 ? (
              <div style={{ position: 'absolute', left: 20, top: 20, padding: '10px 18px', borderRadius: 999, background: 'rgba(255,255,255,0.92)',
                fontSize: 22, fontWeight: 700, color: OLIVE, opacity: interpolate(frame, [from + 28, from + 40], [0, 1], clamp) }}>{inStock}</div>
            ) : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const AboutStory: React.FC<StoryProps> = ({ lang }) => {
  const c = COPY[lang];
  return (
    <AbsoluteFill>
      <Ground />
      <Intro title="WearWise AI" sub={c.tagline} />
      {c.about.beats.map((b, i) => <Beat key={i} i={i} k={b.k} t={b.t} open={c.about.open} inStock={c.about.inStock} />)}
      <EndCard from={END_FROM} tagline={c.tagline} free={c.free} tap={c.tap} />
    </AbsoluteFill>
  );
};

/* ═════════ 2. Search ═════════ */

const SearchScreen: React.FC<{ lang: Lang }> = ({ lang }) => {
  const s = COPY[lang].search;
  const frame = useCurrentFrame();
  const from = at(0);
  const typed = Math.round(interpolate(frame, [from + 4, from + 30], [0, s.query.length], clamp));
  const imgs = ['style-business.jpg', 'style-classic.jpg', 'style-minimal.jpg', 'style-coastal.jpg'];
  return (
    <Screen from={from} to={from + STEP}>
      <AppHeader title={s.kicker} />
      <div style={{ margin: '6px 32px 0', padding: '22px 26px', borderRadius: 28, background: 'white', border: `2px solid ${LINE}`,
        fontSize: 28, fontWeight: 500, color: INK, minHeight: 40 }}>
        {s.query.slice(0, typed)}
        <span style={{ opacity: frame % 20 < 10 && typed < s.query.length ? 1 : 0, color: OLIVE }}>|</span>
      </div>
      <div style={{ display: 'flex', gap: 10, margin: '18px 32px 0' }}>
        {s.chips.map((ch, i) => {
          const p = useIn(from + 30 + i * 4, 10);
          return <div key={i} style={{ opacity: p, transform: `scale(${0.8 + p * 0.2})` }}><Chip on={i === 0} size={22}>{ch}</Chip></div>;
        })}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, margin: '24px 32px 0' }}>
        {imgs.map((img, i) => {
          const p = useIn(from + 40 + i * 5, 14);
          return (
            <div key={i} style={{ opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
              <Product img={img} title={s.results[i]} price={s.prices[i]} rating={['4.8', '4.7', '4.9', '4.6'][i]} w={312} h={270} />
            </div>
          );
        })}
      </div>
    </Screen>
  );
};

const PhotoScreen: React.FC<{ lang: Lang }> = ({ lang }) => {
  const s = COPY[lang].search;
  const frame = useCurrentFrame();
  const from = at(1);
  const scan = interpolate(frame, [from + 6, from + 36], [0, 1], clamp);
  const imgs = ['style-parisian_chic.jpg', 'style-classic.jpg', 'style-old_money.jpg'];
  return (
    <Screen from={from} to={from + STEP}>
      <AppHeader title={s.photo} />
      <div style={{ position: 'relative', margin: '8px 32px 0', height: 560, borderRadius: 34, overflow: 'hidden' }}>
        <Img src={staticFile('welcome.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: `${scan * 100}%`, height: 6, background: TERRA,
          boxShadow: `0 0 30px 8px rgba(183,105,74,0.55)`, opacity: scan < 1 ? 1 : 0 }} />
        <div style={{ position: 'absolute', inset: 0, background: `rgba(246,244,239,${0.25 * (1 - scan)})` }} />
      </div>
      <SectionLabel style={{ margin: '28px 34px 14px', opacity: useIn(from + 34, 10) }}>{s.similar}</SectionLabel>
      <div style={{ display: 'flex', gap: 16, margin: '0 32px' }}>
        {imgs.map((img, i) => {
          const p = useIn(from + 38 + i * 5, 14);
          return (
            <div key={i} style={{ opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
              <Product img={img} title={s.results[(i + 1) % 4]} price={s.prices[(i + 1) % 4]} w={203} h={200} />
            </div>
          );
        })}
      </div>
    </Screen>
  );
};

const HuntScreen: React.FC<{ lang: Lang }> = ({ lang }) => {
  const s = COPY[lang].search;
  const from = at(2);
  const notif = useSpr(from + 26, 15);
  return (
    <Screen from={from} to={from + STEP}>
      <AppHeader title={s.hunts} />
      {s.huntItems.map((h, i) => {
        const p = useIn(from + 4 + i * 6, 14);
        return (
          <div key={i} style={{ margin: '16px 32px 0', padding: 22, borderRadius: 30, background: 'white', display: 'flex', gap: 22,
            alignItems: 'center', boxShadow: '0 8px 24px rgba(36,39,34,0.06)', opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>
            <Img src={staticFile(i === 0 ? 'style-classic.jpg' : 'style-edgy.jpg')} style={{ width: 120, height: 120, borderRadius: 22, objectFit: 'cover' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: INK }}>{h}</div>
              <div style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 10, padding: '8px 16px', borderRadius: 999,
                background: OLIVE_SOFT, color: OLIVE, fontSize: 22, fontWeight: 700 }}>
                <span style={{ width: 10, height: 10, borderRadius: 5, background: OLIVE }} />{s.watching}
              </div>
            </div>
          </div>
        );
      })}
      {/* the push notification */}
      <div style={{ position: 'absolute', left: 22, right: 22, top: 74, padding: '24px 26px', borderRadius: 34,
        background: 'rgba(255,255,255,0.97)', boxShadow: '0 24px 60px rgba(36,39,34,0.25)', display: 'flex', gap: 20, alignItems: 'center',
        transform: `translateY(${(1 - notif) * -260}px)`, opacity: notif, zIndex: 40 }}>
        <Mark size={72} />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: MUTED, fontWeight: 600 }}>
            <span>WearWise</span><span>{s.now}</span>
          </div>
          <div style={{ marginTop: 4, fontSize: 28, fontWeight: 800, color: INK }}>{s.notifTitle}</div>
          <div style={{ marginTop: 2, fontSize: 25, color: MUTED }}>{s.notifBody}</div>
        </div>
      </div>
    </Screen>
  );
};

export const SearchStory: React.FC<StoryProps> = ({ lang }) => {
  const c = COPY[lang];
  return (
    <AbsoluteFill>
      <Ground />
      <Intro title={c.search.intro} />
      {c.search.steps.map((t, i) => (
        <StepCaption key={i} kicker={`${c.search.kicker} · ${i + 1}/3`} title={t} from={at(i)} to={at(i) + STEP} />
      ))}
      <Phone enter={76} exit={STEPS_END} top={520}>
        <SearchScreen lang={lang} />
        <PhotoScreen lang={lang} />
        <HuntScreen lang={lang} />
      </Phone>
      <EndCard from={END_FROM} tagline={c.tagline} free={c.free} tap={c.tap} />
    </AbsoluteFill>
  );
};

/* ═════════ 3. My style ═════════ */

const SetupScreen: React.FC<{ lang: Lang }> = ({ lang }) => {
  const s = COPY[lang].style;
  const frame = useCurrentFrame();
  const from = at(0);
  const sizeOn = frame > from + 14;
  const fill = useIn(from + 18, 18);
  const imgs = ['style-minimal.jpg', 'style-classic.jpg', 'style-parisian_chic.jpg', 'style-casual.jpg'];
  return (
    <Screen from={from} to={from + STEP}>
      <AppHeader title={s.kicker} />
      <SectionLabel style={{ margin: '4px 34px 12px' }}>{s.sizes}</SectionLabel>
      <div style={{ display: 'flex', gap: 12, margin: '0 32px' }}>
        {['XS', 'S', 'M', 'L', 'XL'].map((z) => <Chip key={z} size={26} on={z === 'M' && sizeOn}>{z}</Chip>)}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', margin: '30px 34px 12px' }}>
        <SectionLabel>{s.budget}</SectionLabel>
        <span style={{ fontSize: 26, fontWeight: 800, color: OLIVE }}>{s.budgetVal}</span>
      </div>
      <div style={{ position: 'relative', margin: '0 34px', height: 12, borderRadius: 6, background: SAND }}>
        <div style={{ position: 'absolute', left: '15%', width: `${fill * 55}%`, top: 0, bottom: 0, borderRadius: 6, background: OLIVE }} />
        <div style={{ position: 'absolute', left: '15%', top: -12, width: 36, height: 36, marginLeft: -18, borderRadius: 18, background: 'white', border: `4px solid ${OLIVE}` }} />
        <div style={{ position: 'absolute', left: `${15 + fill * 55}%`, top: -12, width: 36, height: 36, marginLeft: -18, borderRadius: 18, background: 'white', border: `4px solid ${OLIVE}` }} />
      </div>
      <SectionLabel style={{ margin: '40px 34px 14px' }}>{s.styles}</SectionLabel>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, margin: '0 32px' }}>
        {imgs.map((img, i) => {
          const picked = i !== 3 && frame > from + 28 + i * 8;
          const p = useIn(from + 28 + i * 8, 8);
          return (
            <div key={i} style={{ position: 'relative', width: 313, height: 250, borderRadius: 28, overflow: 'hidden',
              outline: picked ? `5px solid ${OLIVE}` : 'none', outlineOffset: -5 }}>
              <Img src={staticFile(img)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '40px 20px 16px',
                background: 'linear-gradient(transparent, rgba(36,39,34,0.6))', color: 'white', fontSize: 26, fontWeight: 700 }}>{s.styleNames[i]}</div>
              {i !== 3 ? <div style={{ position: 'absolute', right: 16, top: 16, transform: `scale(${p})` }}><Check size={46} p={p} /></div> : null}
            </div>
          );
        })}
      </div>
    </Screen>
  );
};

const WeatherScreen: React.FC<{ lang: Lang }> = ({ lang }) => {
  const s = COPY[lang].style;
  const frame = useCurrentFrame();
  const from = at(1);
  const imgs = ['style-old_money.jpg', 'style-minimal.jpg', 'style-classic.jpg'];
  const sway = Math.sin((frame - from) / 10) * 6;
  return (
    <Screen from={from} to={from + STEP}>
      <AppHeader title={s.forYou} />
      <div style={{ margin: '8px 32px 0', padding: 30, borderRadius: 34, background: OLIVE_GRAD, color: 'white', display: 'flex',
        alignItems: 'center', gap: 26, opacity: useIn(from + 2, 12) }}>
        <svg width="110" height="90" viewBox="0 0 110 90" style={{ transform: `translateX(${sway}px)` }}>
          <circle cx="40" cy="36" r="22" fill="#E8C27A" />
          <path d="M30 78h56a18 18 0 0 0 0-36 26 26 0 0 0-50 6 15 15 0 0 0-6 30z" fill="white" opacity="0.95" />
        </svg>
        <div>
          <div style={{ fontSize: 36, fontWeight: 800 }}>{s.weather}</div>
          <div style={{ marginTop: 6, fontSize: 26, opacity: 0.85 }}>{s.weatherHint}</div>
        </div>
      </div>
      <div style={{ position: 'relative', margin: '30px 32px 0', height: 640, borderRadius: 34, background: '#F1EEE8', overflow: 'hidden' }}>
        {imgs.map((img, i) => {
          const p = useIn(from + 16 + i * 7, 16);
          const pos = [{ l: 30, t: 30, w: 330, h: 420 }, { l: 380, t: 40, w: 270, h: 280 }, { l: 380, t: 340, w: 270, h: 270 }][i];
          return (
            <div key={i} style={{ position: 'absolute', left: pos.l, top: pos.t, width: pos.w, height: pos.h, borderRadius: 26,
              overflow: 'hidden', opacity: p, transform: `scale(${0.85 + p * 0.15})`, boxShadow: '0 14px 30px rgba(36,39,34,0.14)' }}>
              <Img src={staticFile(img)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', left: 14, bottom: 14, padding: '8px 16px', borderRadius: 999, background: 'rgba(255,255,255,0.94)',
                fontSize: 22, fontWeight: 700, color: INK }}>{s.outfit[i]} · {s.outfitPrices[i]}</div>
            </div>
          );
        })}
        <div style={{ position: 'absolute', left: 30, top: 480, width: 330, fontFamily: serif, fontSize: 40, fontWeight: 600, color: INK,
          lineHeight: 1.1, opacity: useIn(from + 40, 12) }}>{s.weatherHint}</div>
      </div>
    </Screen>
  );
};

const SizeScreen: React.FC<{ lang: Lang }> = ({ lang }) => {
  const s = COPY[lang].style;
  const frame = useCurrentFrame();
  const from = at(2);
  const card = useSpr(from + 18, 15);
  const mOn = frame > from + 30;
  return (
    <Screen from={from} to={from + STEP}>
      <AppHeader title={s.sizeTitle} />
      <div style={{ margin: '8px 32px 0', borderRadius: 34, overflow: 'hidden', height: 560, opacity: useIn(from + 2, 12) }}>
        <Img src={staticFile('style-business.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ margin: '-80px 52px 0', position: 'relative', padding: 30, borderRadius: 32, background: 'white',
        boxShadow: '0 20px 50px rgba(36,39,34,0.16)', opacity: card, transform: `translateY(${(1 - card) * 60}px)` }}>
        <div style={{ fontSize: 24, fontWeight: 600, color: MUTED }}>{s.sizeItem}</div>
        <div style={{ marginTop: 6, fontFamily: serif, fontSize: 40, fontWeight: 600, color: INK, lineHeight: 1.1 }}>{s.sizeAdvice}</div>
        <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
          {['S', 'M', 'L'].map((z) => <Chip key={z} size={26} on={z === 'M' && mOn}>{z}</Chip>)}
        </div>
        <div style={{ marginTop: 18, fontSize: 24, color: MUTED }}>{s.sizeNote}</div>
      </div>
    </Screen>
  );
};

export const StyleStory: React.FC<StoryProps> = ({ lang }) => {
  const c = COPY[lang];
  return (
    <AbsoluteFill>
      <Ground />
      <Intro title={c.style.intro} />
      {c.style.steps.map((t, i) => (
        <StepCaption key={i} kicker={`${c.style.kicker} · ${i + 1}/3`} title={t} from={at(i)} to={at(i) + STEP} />
      ))}
      <Phone enter={76} exit={STEPS_END} top={520}>
        <SetupScreen lang={lang} />
        <WeatherScreen lang={lang} />
        <SizeScreen lang={lang} />
      </Phone>
      <EndCard from={END_FROM} tagline={c.tagline} free={c.free} tap={c.tap} />
    </AbsoluteFill>
  );
};

/* ═════════ 4. Premium ═════════ */

export const PremiumStory: React.FC<StoryProps> = ({ lang }) => {
  const c = COPY[lang];
  const p = c.premium;
  const frame = useCurrentFrame();
  const mark = useSpr(4, 13);
  const title = useSpr(14);
  const price = useSpr(26, 12);
  const out = interpolate(frame, [STEPS_END - 12, STEPS_END], [1, 0], clamp);
  const shine = interpolate(frame, [40, 90], [-40, 140], clamp);
  return (
    <AbsoluteFill>
      <Ground />
      {frame <= STEPS_END ? (
        <AbsoluteFill style={{ alignItems: 'center', opacity: out }}>
          <div style={{ marginTop: 260, transform: `scale(${0.6 + mark * 0.4})`, opacity: mark }}>
            <Mark size={200} shadow />
          </div>
          <Title size={92} style={{ marginTop: 44, opacity: title, transform: `translateY(${(1 - title) * 30}px)` }}>{p.title}</Title>
          <div style={{ marginTop: 24, display: 'flex', alignItems: 'baseline', gap: 14, opacity: price, transform: `scale(${0.8 + price * 0.2})`,
            padding: '16px 44px', borderRadius: 999, position: 'relative', overflow: 'hidden', background: OLIVE_GRAD, color: 'white' }}>
            <span style={{ fontSize: 76, fontWeight: 800, letterSpacing: -1 }}>{p.price}</span>
            <span style={{ fontSize: 38, fontWeight: 600, opacity: 0.85 }}>{p.per}</span>
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${shine}%`, width: 80, transform: 'skewX(-20deg)',
              background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.35), rgba(255,255,255,0))' }} />
          </div>
          <div style={{ marginTop: 60, width: 880, background: 'white', borderRadius: 40, padding: '20px 40px',
            boxShadow: '0 20px 60px rgba(36,39,34,0.08)' }}>
            {p.features.map((f, i) => {
              const from = 100 + i * 34;
              const q = interpolate(frame, [from, from + 16], [0, 1], { ...clamp, easing: ease });
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 26, padding: '24px 0',
                  borderTop: i ? `2px solid ${LINE}` : 'none', opacity: 0.25 + q * 0.75 }}>
                  <Check size={52} p={q} />
                  <div style={{ fontSize: 36, fontWeight: 600, color: INK }}>{f}</div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 30, fontSize: 32, fontWeight: 600, color: MUTED, opacity: interpolate(frame, [280, 296], [0, 1], clamp) }}>
            {p.cancel}
          </div>
        </AbsoluteFill>
      ) : null}
      <EndCard from={END_FROM} tagline={c.tagline} free={c.free} tap={c.tap} />
    </AbsoluteFill>
  );
};

/* ═════════ highlight covers ═════════ */

export type CoverKind = 'about' | 'search' | 'style' | 'premium';

/** Glyphs for the highlight circles, drawn in olive line work. */
const Glyph: React.FC<{ kind: CoverKind }> = ({ kind }) => {
  const st = { fill: 'none', stroke: OLIVE, strokeWidth: 9, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  if (kind === 'search') {
    return (
      <svg width="300" height="300" viewBox="0 0 120 120">
        <circle cx="52" cy="52" r="30" {...st} />
        <path d="M74 74l24 24" {...st} />
        <circle cx="90" cy="26" r="7" fill={TERRA} />
      </svg>
    );
  }
  if (kind === 'style') {
    return (
      <svg width="320" height="320" viewBox="0 0 120 120">
        <path d="M60 40a10 10 0 1 1 10-10c0 6-10 8-10 14v2" {...st} />
        <path d="M60 46L14 80c-4 3-2 8 3 8h86c5 0 7-5 3-8L60 46z" {...st} />
        <circle cx="94" cy="28" r="7" fill={TERRA} />
      </svg>
    );
  }
  if (kind === 'premium') {
    return (
      <svg width="300" height="300" viewBox="0 0 120 120">
        <path d="M60 14l13 30 32 3-24 21 7 32-28-16-28 16 7-32-24-21 32-3z" {...st} />
        <circle cx="98" cy="20" r="7" fill={TERRA} />
      </svg>
    );
  }
  return (
    <div style={{ fontFamily: serif, fontSize: 330, fontWeight: 500, color: OLIVE, lineHeight: 1, position: 'relative', marginTop: -30 }}>
      W
      <span style={{ position: 'absolute', right: -18, top: 46, width: 58, height: 58, borderRadius: 29, background: TERRA }} />
    </div>
  );
};

/**
 * A highlight cover (1080×1920 still). Instagram crops the middle into a circle,
 * so the glyph sits dead centre on a soft ivory disc.
 */
export const HighlightCover: React.FC<{ kind: CoverKind }> = ({ kind }) => (
  <AbsoluteFill style={{ background: BG, alignItems: 'center', justifyContent: 'center' }}>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, #FBF9F4 0%, ${BG} 40%, #EDE7DB 100%)` }} />
    <div style={{ width: 760, height: 760, borderRadius: 380, background: '#FBF9F4', border: `6px solid ${SAND}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <Glyph kind={kind} />
    </div>
  </AbsoluteFill>
);

