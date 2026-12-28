export const product = {
  name: 'Grão da Serra, 250 g',
  description: 'Grãos arábica de torra média, com notas de chocolate e caramelo.',
  priceInCents: 3990,
  maxQuantity: 10,
};

export const formatBRL = (cents: number) =>
  (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
