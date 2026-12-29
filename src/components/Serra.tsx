import type { CSSProperties } from 'react';

/** progress vai de 0 (madrugada) a 1 (dia claro) */
export function Serra({ progress }: { progress: number }) {
  return (
    <div className="serra" style={{ '--p': progress } as CSSProperties} aria-hidden="true">
      <svg viewBox="0 0 800 900" preserveAspectRatio="xMidYMax meet">
        <circle className="sun" cx="400" cy="640" r="110" />
        <g className="cloud"><ellipse cx="170" cy="210" rx="90" ry="22" /><ellipse cx="200" cy="192" rx="50" ry="28" /></g>
        <g className="cloud slow"><ellipse cx="610" cy="300" rx="70" ry="17" /><ellipse cx="590" cy="286" rx="36" ry="22" /></g>
        <path className="birds" d="M250 330q14-14 28 0q14-14 28 0M330 372q10-10 20 0q10-10 20 0" />
        <path fill="#4f8a62" d="M-2000 900V640H0L210 430l150 170 190-230 250 280H2800V900z" />
        <path fill="#2c6b47" d="M-2000 900V720H0l150-130 190 150 230-200 230 190H2800V900z" />
        <path fill="#10281f" d="M-2000 900V810H0q200-110 420-30t380-40H2800V900z" />
        <g className="steam"><path d="M365 690q-30-35 0-70t0-70" /><path d="M405 680q-30-35 0-70t0-70" /><path d="M445 690q-30-35 0-70t0-70" /></g>
        <ellipse cx="400" cy="872" rx="150" ry="22" fill="#e9e4d8" />
        <path d="M490 745q75-5 65 40t-85 52" fill="none" stroke="#fff" strokeWidth="18" />
        <path d="M300 720h200q0 150-100 150T300 720z" fill="#fff" />
        <ellipse cx="400" cy="720" rx="100" ry="22" fill="#fff" />
        <ellipse cx="400" cy="722" rx="86" ry="15" fill="#5a3418" />
        {[[215, 862, -30], [250, 885, 40], [555, 868, 25], [590, 888, -45], [520, 890, 70]].map(([x, y, r]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <ellipse rx="14" ry="20" fill="#7a4a26" />
            <path d="M0-18q-9 18 0 36" fill="none" stroke="#2e1a0e" strokeWidth="4" />
          </g>
        ))}
      </svg>
    </div>
  );
}
