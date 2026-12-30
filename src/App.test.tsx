import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

afterEach(cleanup);

async function fillAndSubmit() {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByLabelText('Nome completo'), 'Maria Teste');
  await user.type(screen.getByLabelText('E-mail'), 'maria@exemplo.com');
  await user.type(screen.getByLabelText('CPF'), '52998224725');
  await user.click(screen.getByRole('button', { name: 'Ir para o pagamento' }));
  await screen.findByText('Pagamento iniciado', {}, { timeout: 3000 });
  return user;
}

describe('fluxo de checkout (mock)', () => {
  it('não envia com campos vazios e foca o primeiro erro', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Ir para o pagamento' }));
    expect(screen.getByText('Digite nome e sobrenome.')).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByLabelText('Nome completo'));
  });

  it.each([
    ['Simular aprovação', 'Pagamento aprovado'],
    ['Simular recusa', 'Pagamento recusado'],
    ['Cancelar pagamento', 'Pagamento cancelado'],
  ])('%s mostra "%s"', async (button, title) => {
    const user = await fillAndSubmit();
    await user.click(screen.getByRole('button', { name: button }));
    expect(await screen.findByText(title, {}, { timeout: 3000 })).toBeTruthy();
  });
});
