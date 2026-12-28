import pacote from '../assets/pacote.webp';

export function Hero() {
  return (
    <header className="hero">
      <nav className="nav" aria-label="Principal">
        <strong>Grão da Serra</strong>
        <a href="#historia">Nosso café</a>
        <a href="#precos">Preços</a>
      </nav>
      <div className="hero-body">
        <div>
          <h1>Da serra <em>à sua xícara.</em></h1>
          <p className="lead">Arábica de torra média, com notas de chocolate e caramelo.</p>
          <a className="cta" href="#comprar">Comprar agora</a>
        </div>
        <div className="arch">
          <img src={pacote} alt="Pacote amarelo de café Grão da Serra, 250 g" />
        </div>
      </div>
    </header>
  );
}
