import { formatBRL, product } from '../data/product';

interface Props {
  quantity: number;
  onChange: (quantity: number) => void;
}

export function ProductSummary({ quantity, onChange }: Props) {
  return (
    <section className="product" aria-labelledby="product-name">
      <h2 id="product-name">{product.name}</h2>
      <p>{product.description}</p>
      <div className="quantity" role="group" aria-label="Quantidade">
        <button type="button" aria-label="Diminuir" disabled={quantity <= 1} onClick={() => onChange(quantity - 1)}>−</button>
        <output aria-live="polite">{quantity}</output>
        <button type="button" aria-label="Aumentar" disabled={quantity >= product.maxQuantity} onClick={() => onChange(quantity + 1)}>+</button>
      </div>
      <p className="total">Total: <strong>{formatBRL(product.priceInCents * quantity)}</strong></p>
    </section>
  );
}
