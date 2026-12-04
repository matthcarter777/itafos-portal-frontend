import { describe, expect, it } from 'vitest';
import { digits, parseTon, requestSchema, validCnpj, type RequestForm } from './request.schema';
const valid: RequestForm={
  mode:'PARCIAL',orders:[{cnpj:'11.222.333/0001-81',orderNumber:'6666'}],quantityTon:'12,500',
  email:'cliente@example.com',requestedDate:'2099-12-01',carrierCnpj:'04.252.011/0001-10',driverName:'Motorista Exemplo',vehiclePlate:'ABC1D23'
};
describe('Validação pública',()=>{
  it('identifica CNPJs numéricos e normaliza dígitos',()=>{
    expect(digits('11.222.333/0001-81')).toBe('11222333000181');
    expect(validCnpj('11.222.333/0001-81')).toBe(true);
    expect(validCnpj('00.000.000/0000-00')).toBe(false);
    expect(validCnpj('11.222.333/0001-82')).toBe(false);
  });
  it('aceita decimal brasileiro, não milhares ambíguos',()=>{
    expect(parseTon('25,500')).toBe(25.5);
    expect(parseTon('3.125')).toBe(3.125);
    expect(Number.isNaN(parseTon('abc'))).toBe(true);
    expect(Number.isNaN(parseTon('1,000,000'))).toBe(true);
  });
  it('aceita parcial com um pedido e volume',()=>{
    expect(requestSchema.safeParse(valid).success).toBe(true);
  });
  it('proíbe mais de um pedido em parcial',()=>{
    expect(requestSchema.safeParse({...valid,orders:[...valid.orders,...valid.orders]}).success).toBe(false);
  });
  it('final de saldo aceita múltiplos pedidos sem volume',()=>{
    expect(requestSchema.safeParse({...valid,mode:'FINAL_SALDO',quantityTon:'',orders:[valid.orders[0],{cnpj:'04.252.011/0001-10',orderNumber:'6667'}]}).success).toBe(true);
  });
  it('proíbe pedidos duplicados',()=>{
    expect(requestSchema.safeParse({...valid,mode:'FINAL_SALDO',orders:[valid.orders[0],valid.orders[0]]}).success).toBe(false);
  });
  it('recusa placa inválida, e-mail inválido e data passada',()=>{
    expect(requestSchema.safeParse({...valid,vehiclePlate:'INVALID'}).success).toBe(false);
    expect(requestSchema.safeParse({...valid,email:'not-email'}).success).toBe(false);
    expect(requestSchema.safeParse({...valid,requestedDate:'2000-01-01'}).success).toBe(false);
  });
});
