import { useState } from 'react';
import { ProductSummary } from './components/ProductSummary';
import { Serra } from './components/Serra';
import { product } from './data/product';

export default function App() {
  const [quantity, setQuantity] = useState(1);
  const progress = (quantity - 1) / (product.maxQuantity - 1);

  return (
    <div className="shop">
      <div className="view">
        <Serra progress={progress} />
        <h1>Grão da Serra</h1>
        <p className="tag">Café especial em grãos, torrado na medida</p>
        <p>Cada pacote de café faz o sol subir.</p>
      </div>
      <main>
        <ProductSummary quantity={quantity} onChange={setQuantity} />
        <footer>Marca fictícia, criada para um desafio técnico.</footer>
      </main>
    </div>
  );
}
