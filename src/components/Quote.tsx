import { calcTotal, formatBRL, tiers } from '../data/product';

export function Quote({ onSelect }: { onSelect: (quantity: number) => void }) {
  return (
    <section className="section" id="precos">
      <h2>Quanto mais, melhor o preço</h2>
      <div className="tiers">
        {tiers.map(({ min }) => (
          <a key={min} className="tier" href="#comprar" onClick={() => onSelect(min)}>
            <span>{min === 1 ? '1 pacote' : `${min} pacotes`}</span>
            <strong>{formatBRL(calcTotal(min))}</strong>
            <span>{formatBRL(calcTotal(min) / min)} cada</span>
          </a>
        ))}
      </div>
    </section>
  );
}
