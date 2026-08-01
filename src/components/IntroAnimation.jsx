import { useEffect, useState } from 'react';
import './IntroAnimation.css';

function shouldPlayIntro() {
  if (typeof window === 'undefined') return false;
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function IntroAnimation() {
  const [visible, setVisible] = useState(shouldPlayIntro);
  const [phase, setPhase] = useState('enter');

  useEffect(() => {
    if (!visible) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const raf = requestAnimationFrame(() => setPhase('hold'));
    const timers = [
      setTimeout(() => setPhase('split'), 300),
      setTimeout(() => setPhase('settle'), 750),
      setTimeout(() => setPhase('exit'), 1150),
      setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = previousOverflow;
      }, 1400),
    ];

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className={`intro-overlay intro-phase-${phase}`} aria-hidden="true">
      <div className="intro-mark">
        <svg viewBox="0 0 6746.65 3602.17" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="introWaveGradient" gradientUnits="userSpaceOnUse" x1="2981" y1="1300" x2="4650" y2="2200">
              <stop offset="0" stopColor="#1A7EED" />
              <stop offset="1" stopColor="#893AF8" />
            </linearGradient>
          </defs>
          <path
            className="intro-piece intro-piece-c"
            fill="#1A7EED"
            d="M2981.4 1079.09c18.22,0 27.34,22.02 14.45,34.91l-197.58 197.58 -3.47 3.68 -30.06 29.85 -28.83 28.83 -4.7 4.91 -114.85 114.67c-3.83,3.82 -9.04,5.97 -14.45,5.97l-664.26 0c-166.57,0 -301.6,135.03 -301.6,301.6l0 281.15c0,11.29 9.16,20.44 20.44,20.44l691.53 0c11.31,0 20.45,9.17 20.45,20.45l0 379.51c0,11.28 -9.14,20.44 -20.45,20.44l-1111.93 0c-11.29,0 -20.45,-9.16 -20.45,-20.44l0 -701.55c0,-107.55 23.72,-209.79 65.84,-301.6 71.98,-156.42 198.14,-282.58 354.56,-354.56 35.16,-16.15 71.97,-29.65 109.8,-40.08 61.14,-16.77 125.34,-25.77 191.8,-25.77l1043.76 0z"
          />
          <path
            className="intro-piece intro-piece-wave"
            fill="url(#introWaveGradient)"
            d="M4273.59 1801.08c18.22,0 27.34,22.02 14.45,34.9l-375.96 375.99 -26.43 26.42c-3.83,3.84 -9.05,5.99 -14.46,5.99l-266.04 0c-5.42,0 -10.61,-2.15 -14.46,-5.99l-135.65 -135.65 -226.52 -226.52c-8,-8 -20.94,-8 -28.91,0l-226.52 226.52 -100.19 100.19c-8,8 -20.94,8 -28.94,0l-100.19 -100.19 -109.86 -109.87 -45.74 -45.76c-8,-7.98 -8,-20.92 0,-28.92l69.85 -69.85 47.27 -47.27 348.2 -348.2c3.84,-3.85 9.04,-5.99 14.45,-5.99l295.43 0c5.42,0 10.61,2.14 14.45,5.99l46.54 46.53 76.03 76.02 219.81 219.65c3.85,3.84 9.04,5.99 14.45,5.99l538.94 0z"
          />
          <path
            className="intro-piece intro-piece-d"
            fill="#893AF8"
            d="M5531.02 1801.08c0,107.63 -23.64,209.83 -65.81,301.66 -23.48,50.61 -52.36,98.2 -86.39,141.63 -70.58,90.71 -162.39,164.15 -268.1,212.86 -91.83,42.16 -193.88,65.8 -301.66,65.8l-776.36 0c-18.23,0 -27.34,-22.02 -14.46,-34.9l197.57 -197.44 3.52 -3.68 30.01 -30.02 12.62 -12.62 135.83 -135.67c3.83,-3.82 9.02,-5.97 14.44,-5.97l388.28 0c162.41,0 302.17,-124.77 309.86,-286.98 8.22,-173.23 -129.89,-316.34 -301.3,-316.34l-876.54 0c-11.29,0 -20.45,-9.16 -20.45,-20.45l0 -379.4c0,-11.28 9.16,-20.45 20.45,-20.45l876.54 0c71.55,0 140.68,10.37 205.99,29.85 32.9,9.75 64.83,21.71 95.67,35.93 138.45,63.73 253.1,169.92 327.5,301.99 9.75,17.07 18.7,34.66 26.99,52.53 42.16,91.83 65.81,194.03 65.81,301.66z"
          />
        </svg>
      </div>
    </div>
  );
}
