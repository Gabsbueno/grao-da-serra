import { useEffect, useRef, type CSSProperties } from 'react';
import { CoffeeBag } from './CoffeeBag';

// Valores fixos derivados do índice: o resultado é igual a cada renderização
const beans = Array.from({ length: 36 }, (_, i) => ({
  '--d': 0.15 + i * 0.017,
  '--x': `${((i * 47) % 140) - 50}px`,
  '--r': `${(i * 83) % 360}deg`,
}));

export function PourScene() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current!;
      const distance = el.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / distance));
      el.style.setProperty('--p', progress.toFixed(3));
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="scene" ref={ref}>
      <div className="stage">
        <div>
          <h1>Café de altitude, direto na sua xícara</h1>
          <a className="cta" href="#comprar">Comprar agora</a>
        </div>
        <div className="pour">
          <CoffeeBag />
          {beans.map((style, i) => (
            <span key={i} className="bean" style={style as CSSProperties} aria-hidden="true" />
          ))}
        </div>
      </div>
    </header>
  );
}
