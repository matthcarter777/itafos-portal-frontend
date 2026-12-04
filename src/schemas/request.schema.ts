import { z } from 'zod';

export function digits(text: string): string { return text.replace(/\D/g, ''); }

/** Traditional numeric CNPJ validation; backend remains authoritative. */
export function validCnpj(raw: string): boolean {
  const cnpj = digits(raw);
  if (!/^\d{14}$/.test(cnpj) || /^(\d)\1+$/.test(cnpj)) return false;
  const verify = (size: number) => {
    const values = cnpj.slice(0, size).split('').map(Number);
    const weights = size === 12 ? [5,4,3,2,9,8,7,6,5,4,3,2] : [6,5,4,3,2,9,8,7,6,5,4,3,2];
    const mod = values.reduce((sum, d, i) => sum + d * weights[i], 0) % 11;
    return mod < 2 ? 0 : 11 - mod;
  };
  return Number(cnpj[12]) === verify(12) && Number(cnpj[13]) === verify(13);
}
export function parseTon(raw: string): number {
  const text = raw.trim().replace(/\s/g, '');
  if (!text || !/^\d+(?:[.,]\d{1,3})?$/.test(text)) return NaN;
  return Number(text.replace(',', '.'));
}
export function localToday(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
}
const orderSchema = z.object({
  cnpj: z.string().refine(validCnpj, 'Informe um CNPJ válido.'),
  orderNumber: z.string().trim().min(1, 'Informe o número do pedido.').max(30, 'Número muito longo.')
});
export const requestSchema = z.object({
  mode: z.enum(['PARCIAL','FINAL_SALDO']),
  orders: z.array(orderSchema).min(1, 'Informe um pedido.'),
  quantityTon: z.string().optional(),
  email: z.string().trim().email('Informe um e-mail válido.'),
  requestedDate: z.string().min(1, 'Informe a data pretendida.').refine(v=>/^\d{4}-\d{2}-\d{2}$/.test(v) && v>=localToday(), 'Escolha uma data de hoje em diante.'),
  carrierCnpj: z.string().refine(validCnpj, 'Informe um CNPJ válido para a transportadora.'),
  driverName: z.string().trim().min(3, 'Informe o nome do motorista.').max(120),
  vehiclePlate: z.string().trim().refine(v=>/^[A-Z]{3}-?\d[A-Z0-9]\d{2}$/i.test(v), 'Informe uma placa válida (ABC1234 ou ABC1D23).')
}).superRefine((data, context) => {
  if (data.mode === 'PARCIAL') {
    if (data.orders.length !== 1) context.addIssue({code:'custom', path:['orders'], message:'Carregamento parcial deve conter exatamente um pedido.'});
    const quantity = parseTon(data.quantityTon ?? '');
    if (!Number.isFinite(quantity) || quantity <= 0) context.addIssue({code:'custom', path:['quantityTon'], message:'Informe a quantidade em toneladas maior que zero.'});
  }
  const ids = new Set<string>();
  data.orders.forEach((o, i) => {
    const id = `${digits(o.cnpj)}:${o.orderNumber.trim()}`;
    if (ids.has(id)) context.addIssue({code:'custom', path:['orders',i,'orderNumber'],message:'Pedido duplicado nesta solicitação.'});
    ids.add(id);
  });
});
export type RequestForm = z.infer<typeof requestSchema>;
export const requestDefaults: RequestForm = {
  mode:'PARCIAL', orders:[{cnpj:'',orderNumber:''}], quantityTon:'',
  email:'', requestedDate:'', carrierCnpj:'', driverName:'', vehiclePlate:''
};
