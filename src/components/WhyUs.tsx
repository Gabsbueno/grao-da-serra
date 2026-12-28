import { useEffect, useRef, useState } from 'react';
import pacote from '../assets/pacote.webp';
import xicara from '../assets/xicara.webp';

const steps = [
  { image: pacote, title: 'Nasce na altitude', text: 'Arábica cultivado em serra, onde o fruto amadurece devagar e fica mais doce.' },
  { image: pacote, title: 'Torra no ponto', text: 'A torra média equilibra corpo e acidez e revela chocolate e caramelo.' },
  { image: xicara, title: 'Chega à sua xícara', text: 'Leve mais e pague menos: 5% a partir de 3 pacotes, 10% a partir de 5.' },
];

export function WhyUs() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
      }),
      // Só a faixa em 70% da altura da tela conta como "ativa"
      { rootMargin: '-70% 0px -29% 0px' },
    );
    list.current!.querySelectorAll('li').forEach((li) => observer.observe(li));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="story" id="historia" aria-label="Por que escolher a Grão da Serra">
      <div className="story-photo" aria-hidden="true">
        <img src={pacote} alt="" className={steps[active].image === pacote ? 'on' : ''} style={{ scale: active === 1 ? '1.25' : '1' }} />
        <img src={xicara} alt="" className={steps[active].image === xicara ? 'on' : ''} />
      </div>
      <ol ref={list}>
        {steps.map((step, i) => (
          <li key={step.title} data-index={i} className={i === active ? 'on' : ''}>
            <h2>{step.title}</h2>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
