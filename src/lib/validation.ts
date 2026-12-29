export interface Customer { name: string; email: string; cpf: string }
export type Errors = Partial<Record<keyof Customer, string>>;

export function formatCPF(value: string) {
  return value.replace(/\D/g, '').slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

export function isValidCPF(value: string) {
  const d = value.replace(/\D/g, '');
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false;
  const digit = (size: number) => {
    let sum = 0;
    for (let i = 0; i < size; i++) sum += Number(d[i]) * (size + 1 - i);
    return ((sum * 10) % 11) % 10;
  };
  return digit(9) === Number(d[9]) && digit(10) === Number(d[10]);
}

export function validate({ name, email, cpf }: Customer): Errors {
  const errors: Errors = {};
  if (name.trim().split(/\s+/).length < 2) errors.name = 'Digite nome e sobrenome.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Digite um e-mail como nome@exemplo.com.';
  if (!isValidCPF(cpf)) errors.cpf = 'CPF inválido. Confira os 11 números.';
  return errors;
}
