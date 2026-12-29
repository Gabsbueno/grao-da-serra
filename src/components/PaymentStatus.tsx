import { isMock, type Action, type Payment } from '../services/gateway';

const titles = {
  pending: 'Pagamento iniciado',
  approved: 'Pagamento aprovado',
  declined: 'Pagamento recusado',
  cancelled: 'Pagamento cancelado',
  failed: 'O pagamento falhou',
};

interface Props {
  payment: Payment;
  busy: boolean;
  onAction: (action: Action) => void;
  onReset: () => void;
}

export function PaymentStatus({ payment, busy, onAction, onReset }: Props) {
  return (
    <section className="status">
      <h2>{titles[payment.status]}</h2>
      {payment.status === 'pending' ? (
        <>
          {payment.pixCode && <code>{payment.pixCode}</code>}
          <p>Ambiente de testes: escolha o resultado.</p>
          <button type="button" className="pay" disabled={busy} onClick={() => onAction('approve')}>Simular aprovação</button>
          <button type="button" disabled={busy} onClick={() => onAction('decline')}>Simular recusa</button>
          <button type="button" disabled={busy} onClick={() => onAction('cancel')}>Cancelar pagamento</button>
        </>
      ) : (
        <button type="button" className="pay" onClick={onReset}>
          {payment.status === 'approved' ? 'Fazer outro pedido' : 'Tentar de novo'}
        </button>
      )}
      <small>Protocolo: {payment.id}{isMock && ' (mock, nada é cobrado)'}</small>
    </section>
  );
}
