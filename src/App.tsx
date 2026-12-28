import { useState } from 'react';
import { CoffeeBag } from './components/CoffeeBag';
import { ProductSummary } from './components/ProductSummary';

export default function App() {
  const [quantity, setQuantity] = useState(1);

  return (
    <main className="layout">
      <header className="hero">
        <h1>Café de altitude, direto na sua xícara</h1>
        <CoffeeBag />
      </header>
      <div className="panel">
        <ProductSummary quantity={quantity} onChange={setQuantity} />
      </div>
    </main>
  );
}
