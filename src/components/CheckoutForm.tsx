import { useState, type FormEvent } from 'react';
import { formatCPF, validate, type Customer } from '../lib/validation';

export type Method = 'pix' | 'card';

const fields = [
  { key: 'name', label: 'Nome completo', type: 'text', autoComplete: 'name' },
  { key: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
  { key: 'cpf', label: 'CPF', type: 'text', autoComplete: 'off' },
] as const;

export function CheckoutForm({ onSubmit }: { onSubmit: (customer: Customer, method: Method) => void }) {
  const [values, setValues] = useState<Customer>({ name: '', email: '', cpf: '' });
  const [touched, setTouched] = useState<Partial<Record<keyof Customer, boolean>>>({});
  const [method, setMethod] = useState<Method>('pix');
  const errors = validate(values);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ name: true, email: true, cpf: true });
    const invalid = fields.find((f) => errors[f.key]);
    if (invalid) {
      event.currentTarget.querySelector<HTMLInputElement>(`#${invalid.key}`)?.focus();
      return;
    }
    onSubmit(values, method);
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {fields.map(({ key, label, type, autoComplete }) => {
        const error = touched[key] ? errors[key] : undefined;
        return (
          <div key={key} className="field">
            <label htmlFor={key}>{label}</label>
            <input
              id={key} type={type} autoComplete={autoComplete} inputMode={key === 'cpf' ? 'numeric' : undefined}
              value={values[key]} aria-invalid={!!error} aria-describedby={error ? `${key}-error` : undefined}
              onChange={(e) => setValues({ ...values, [key]: key === 'cpf' ? formatCPF(e.target.value) : e.target.value })}
              onBlur={() => setTouched((t) => ({ ...t, [key]: true }))}
            />
            {error && <small id={`${key}-error`} role="alert">{error}</small>}
          </div>
        );
      })}
      <fieldset>
        <legend>Pagamento</legend>
        {(['pix', 'card'] as const).map((m) => (
          <label key={m}>
            <input type="radio" name="method" checked={method === m} onChange={() => setMethod(m)} />
            {m === 'pix' ? 'Pix' : 'Cartão'}
          </label>
        ))}
      </fieldset>
      <button type="submit" className="pay">Ir para o pagamento</button>
    </form>
  );
}
