import { useState } from 'react';
import { Hero } from './components/Hero';
import { ProductSummary } from './components/ProductSummary';
import { Quote } from './components/Quote';
import { WhyUs } from './components/WhyUs';

export default function App() {
  const [quantity, setQuantity] = useState(1);

  return (
    <>
      <Hero />
      <main>
        <WhyUs />
        <Quote onSelect={setQuantity} />
        <div id="comprar" className="buy">
          <ProductSummary quantity={quantity} onChange={setQuantity} />
        </div>
      </main>
      <footer>Grão da Serra é uma marca fictícia, criada para um desafio técnico.</footer>
    </>
  );
}
