export type Status = 'pending' | 'approved' | 'declined' | 'cancelled' | 'failed';
export type Action = 'approve' | 'decline' | 'cancel';
export interface Payment { id: string; status: Status; pixCode?: string }

const BASE = 'https://www.juntosefaz.com.br/gateway/api/v1';
const TOKEN = import.meta.env.VITE_GATEWAY_TOKEN;
export const isMock = import.meta.env.VITE_GATEWAY_MODE !== 'sandbox';

const results: Record<Action, Status> = { approve: 'approved', decline: 'declined', cancel: 'cancelled' };

async function request(path: string, body: object): Promise<Payment> {
  const response = await fetch(BASE + path, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Gateway respondeu ${response.status}`);
  const data = await response.json();
  return { id: data.id, status: data.status, pixCode: data.pix_code };
}

const wait = () => new Promise((resolve) => setTimeout(resolve, 900));

// Só valor e método são enviados: nenhum dado pessoal vai para o ambiente de testes
export async function createPayment(amountInCents: number, method: 'pix' | 'card'): Promise<Payment> {
  if (!isMock) return request('/payments', { amount: amountInCents / 100, currency: 'BRL', method });
  await wait();
  const id = `mock_${Date.now()}`;
  return { id, status: 'pending', pixCode: method === 'pix' ? `SIMULACAO_SEM_VALOR_${id}` : undefined };
}

export async function resolvePayment(payment: Payment, action: Action): Promise<Payment> {
  if (!isMock) {
    const result = await request(`/payments/${encodeURIComponent(payment.id)}/${action}`, {});
    return { ...payment, status: result.status };
  }
  await wait();
  return { ...payment, status: results[action] };
}
