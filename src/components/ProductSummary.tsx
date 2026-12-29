import { calcTotal, formatBRL, product, tiers } from '../data/product';

interface Props {
  quantity: number;
  onChange: (quantity: number) => void;
}

export function ProductSummary({ quantity, onChange }: Props) {
  const full = product.priceInCents * quantity;
  const total = calcTotal(quantity);

  return (
    <section aria-labelledby="product-name">
      <h2 id="product-name">{product.name}</h2>
      <p>{product.description}</p>
      <div className="tiers" role="group" aria-label="Ofertas">
        {tiers.map(({ min, discount }) => (
          <button key={min} type="button" className="tier" aria-pressed={quantity === min} onClick={() => onChange(min)}>
            <strong>{min} un.</strong>
            <span>{discount ? `${discount * 100}% off` : 'avulso'}</span>
          </button>
        ))}
      </div>
      <div className="quantity" role="group" aria-label="Quantidade">
        <button type="button" aria-label="Diminuir" disabled={quantity <= 1} onClick={() => onChange(quantity - 1)}>−</button>
        <output aria-live="polite">{quantity} {quantity === 1 ? 'pacote' : 'pacotes'}</output>
        <button type="button" aria-label="Aumentar" disabled={quantity >= product.maxQuantity} onClick={() => onChange(quantity + 1)}>+</button>
      </div>
      <p className="total">
        <span>Total {total < full && <s>{formatBRL(full)}</s>}</span>
        <strong>{formatBRL(total)}</strong>
      </p>
    </section>
  );
}
