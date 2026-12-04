/** Synthetic operational fixtures. NEVER use this module to populate real client-facing API responses. */
export type Status = 'Pendente de aprovação' | 'Aprovado (aguardando)' | 'Em carregamento' | 'Finalizado' | 'Cancelado';
export type DemoRole = 'LOGISTICA' | 'OPERADOR' | 'TI';
export type DemoRequest = {protocol:string; client:string; mode:'PARCIAL'|'FINAL_SALDO'; quantity:number; requestedDate:string; status:Status; orders:string[]; driver:string; carrier:string; vehicle:string; warehouse:string};
function day(offset: number) { const d = new Date(); d.setDate(d.getDate()+offset); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
export const demoRequests: DemoRequest[] = [
  {protocol:'DEMO-001',client:'Empresa Exemplo Norte',mode:'PARCIAL',quantity:25.5,requestedDate:day(0),status:'Pendente de aprovação',orders:['6001'],driver:'Carlos Exemplo',carrier:'Transportadora Modelo A',vehicle:'ABC1D23',warehouse:'Arraias'},
  {protocol:'DEMO-002',client:'Grupo Comercial Demonstrativo',mode:'FINAL_SALDO',quantity:38.2,requestedDate:day(1),status:'Aprovado (aguardando)',orders:['6002','6003'],driver:'Marcos Exemplo',carrier:'Transporte Modelo B',vehicle:'DEF2G34',warehouse:'Arraias'},
  {protocol:'DEMO-003',client:'Comercial Modelo Sul',mode:'PARCIAL',quantity:12.0,requestedDate:day(0),status:'Em carregamento',orders:['6004'],driver:'Ana Exemplo',carrier:'Transportadora Modelo C',vehicle:'GHI3J45',warehouse:'Arraias'},
  {protocol:'DEMO-004',client:'Agro Modelo Ltda',mode:'FINAL_SALDO',quantity:60.0,requestedDate:day(3),status:'Pendente de aprovação',orders:['6005','6006'],driver:'João Exemplo',carrier:'Transporte Modelo A',vehicle:'JKL4M56',warehouse:'Arraias'},
  {protocol:'DEMO-005',client:'Empresa de Exemplo GO',mode:'PARCIAL',quantity:20.0,requestedDate:day(-1),status:'Finalizado',orders:['6007'],driver:'Bruna Exemplo',carrier:'Transporte Modelo D',vehicle:'MNO5P67',warehouse:'Arraias'},
  {protocol:'DEMO-006',client:'Grupo Demonstração BR',mode:'PARCIAL',quantity:17.8,requestedDate:day(5),status:'Cancelado',orders:['6008'],driver:'Paulo Exemplo',carrier:'Transportadora Modelo E',vehicle:'PQR6S78',warehouse:'Arraias'},
  {protocol:'DEMO-007',client:'Cooperativa Ilustrativa',mode:'PARCIAL',quantity:33.0,requestedDate:day(2),status:'Aprovado (aguardando)',orders:['6009'],driver:'Rita Exemplo',carrier:'Transporte Modelo B',vehicle:'STU7V89',warehouse:'Arraias'},
];
export const demoUsers = [
  {name:'Mariana Exemplo',email:'mariana@example.invalid',role:'LOGISTICA',state:'Ativo'},
  {name:'Ricardo Exemplo',email:'ricardo@example.invalid',role:'OPERADOR',state:'Ativo'},
  {name:'Alex Exemplo',email:'alex@example.invalid',role:'TI',state:'Ativo'},
  {name:'Sofia Exemplo',email:'sofia@example.invalid',role:'LOGISTICA',state:'Inativo'},
];
export function dateBR(dayISO:string) { const [y,m,d]=dayISO.split('-'); return `${d}/${m}/${y}`; }
export function statusVariant(s:Status): 'amber'|'green'|'blue'|'red'|'neutral' {
  switch(s) {case 'Pendente de aprovação':return 'amber';case 'Aprovado (aguardando)':return 'blue';case 'Em carregamento':return 'blue';case 'Finalizado':return 'green';case 'Cancelado':return 'red';}
}
