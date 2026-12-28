const reasons = [
  ['Grãos de altitude', 'Arábica cultivado em serra, onde o fruto amadurece devagar e fica mais doce.'],
  ['Torra média', 'Equilibra corpo e acidez, com notas de chocolate e caramelo.'],
  ['Compre mais, pague menos', '5% de desconto a partir de 3 pacotes e 10% a partir de 5.'],
];

export function WhyUs() {
  return (
    <section className="section">
      <h2>Por que escolher a Grão da Serra</h2>
      <ul className="reasons">
        {reasons.map(([title, text]) => (
          <li key={title}><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ul>
    </section>
  );
}
