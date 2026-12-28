export const product = {
  name: 'Grão da Serra, 250 g',
  description: 'Grãos arábica de torra média, com notas de chocolate e caramelo.',
  priceInCents: 3990,
  maxQuantity: 10,
};

export const formatBRL = (cents: number) =>
  (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const tiers = [
  { min: 1, discount: 0 },
  { min: 3, discount: 0.05 },
  { min: 5, discount: 0.1 },
];

export function calcTotal(quantity: number) {
  const tier = [...tiers].reverse().find((t) => quantity >= t.min)!;
  return Math.round(product.priceInCents * quantity * (1 - tier.discount));
}
