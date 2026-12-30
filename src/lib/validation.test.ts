import { describe, expect, it } from 'vitest';
import { formatCPF, isValidCPF, validate } from './validation';

describe('validação dos dados do cliente', () => {
  it('formata o CPF e limita a 11 dígitos', () => {
    expect(formatCPF('5299822472599')).toBe('529.982.247-25');
  });

  it('confere os dígitos verificadores do CPF', () => {
    expect(isValidCPF('529.982.247-25')).toBe(true);
    expect(isValidCPF('529.982.247-24')).toBe(false);
    expect(isValidCPF('111.111.111-11')).toBe(false);
  });

  it('aponta todos os campos inválidos', () => {
    const errors = validate({ name: 'Ana', email: 'ana@', cpf: '' });
    expect(Object.keys(errors)).toEqual(['name', 'email', 'cpf']);
  });
});
