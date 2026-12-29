import { useState } from 'react';
import { CheckoutForm, type Method } from './components/CheckoutForm';
import { PaymentStatus } from './components/PaymentStatus';
import { ProductSummary } from './components/ProductSummary';
import { Serra } from './components/Serra';
import { calcTotal, product } from './data/product';
import { createPayment, isMock, resolvePayment, type Action, type Payment } from './services/gateway';

export default function App() {
  const [quantity, setQuantity] = useState(1);
  const [payment, setPayment] = useState<Payment | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const progress = (quantity - 1) / (product.maxQuantity - 1);

  async function run(task: () => Promise<Payment>) {
    setBusy(true);
    setError('');
    try {
      setPayment(await task());
    } catch {
      setError('Não foi possível falar com a gateway. Confira a conexão e tente de novo.');
    } finally {
      setBusy(false);
    }
  }

  const pay = (method: Method) => run(() => createPayment(calcTotal(quantity), method));
  const act = (action: Action) => run(() => resolvePayment(payment!, action));
  const mood = busy ? 'loading' : error ? 'failed' : payment?.status ?? 'idle';

  return (
    <div className="shop">
      <div className={`view ${mood}`}>
        <Serra progress={mood === 'approved' ? 1 : ['declined', 'failed', 'cancelled'].includes(mood) ? 0 : progress} />
        <h1>Grão da Serra</h1>
        <p className="tag">Café especial em grãos, torrado na medida</p>
        <p>Cada pacote de café faz o sol subir.</p>
      </div>
      <main>
        {isMock && <p className="mock">Modo simulação: nenhum valor é cobrado.</p>}
        <div className="steps" hidden={!!payment}>
          <ProductSummary quantity={quantity} onChange={setQuantity} />
          <CheckoutForm onSubmit={(_, method) => { if (!busy) pay(method); }} />
        </div>
        {payment && <PaymentStatus payment={payment} busy={busy} onAction={act} onReset={() => setPayment(null)} />}
        <p role="status">{busy ? 'Processando pagamento…' : ''}</p>
        {error && <p role="alert" className="error">{error}</p>}
        <footer>Marca fictícia, criada para um desafio técnico.</footer>
      </main>
    </div>
  );
}
