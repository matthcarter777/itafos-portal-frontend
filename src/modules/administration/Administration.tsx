import { Link, useParams } from 'react-router-dom';
import { Ban, Lock, Plus, ShieldCheck, Users, UserRoundCog } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { demoUsers } from './demo-data';
import { useDemoRole } from './demo-context';
const tabs=[{id:'usuarios',label:'Usuários'},{id:'perfis',label:'Perfis'},{id:'permissoes',label:'Permissões'},{id:'aprovadores',label:'Aprovadores'}];
const permissions=[
  {feature:'Consultar solicitações',LOGISTICA:true,OPERADOR:true,TI:true},
  {feature:'Aprovar/reprovar',LOGISTICA:true,OPERADOR:false,TI:false},
  {feature:'Finalizar/cancelar',LOGISTICA:false,OPERADOR:true,TI:false},
  {feature:'Consultar agenda',LOGISTICA:true,OPERADOR:true,TI:true},
  {feature:'Gerenciar usuários e perfis',LOGISTICA:false,OPERADOR:false,TI:true},
  {feature:'Configurar aprovadores',LOGISTICA:false,OPERADOR:false,TI:true}
];
export function Administration() {
  const {role}=useDemoRole();const {tab='usuarios'}=useParams();
  if(role!=='TI') return <Card><CardContent className="flex items-start gap-3"><Lock className="shrink-0 text-rose-600"/><div><h2 className="font-bold text-navy-900">Administração exclusiva da TI</h2><p className="mt-2 text-sm text-slate-500">O perfil atual não pode realizar manutenção administrativa. A permissão real também deverá ser validada no backend.</p></div></CardContent></Card>;
  return <><div className="mb-6"><p className="eyebrow">CONFIGURAÇÕES</p><h2 className="section-title mt-2">Administração do portal</h2><p className="mt-2 text-sm text-slate-500">Cadastros simulados, sem alteração ou persistência de informações.</p></div><div className="mb-5 flex max-w-full gap-2 overflow-auto pb-1">{tabs.map(t=><Link key={t.id} to={`/demonstracao/administracao/${t.id}`} className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold ${tab===t.id?'bg-navy-900 text-white':'border border-slate-200 bg-white text-slate-600'}`}>{t.label}</Link>)}</div>
    {tab==='usuarios'&&<Card><CardContent className="p-0"><div className="flex items-center justify-between p-5"><div><h3 className="font-bold text-navy-900">Usuários cadastrados</h3><p className="mt-1 text-xs text-slate-500">Exemplos fictícios de usuários e seus papéis.</p></div><Button disabled size="sm"><Plus size={16}/> Adicionar usuário</Button></div><div className="overflow-table"><table className="admin-table"><thead><tr><th>Usuário</th><th>E-mail</th><th>Perfil</th><th>Situação</th><th>Manutenção</th></tr></thead><tbody>{demoUsers.map(u=><tr key={u.email}><td className="font-semibold text-navy-900">{u.name}</td><td>{u.email}</td><td><Badge variant="blue">{u.role}</Badge></td><td><Badge variant={u.state==='Ativo'?'green':'neutral'}>{u.state}</Badge></td><td><Button disabled size="sm" variant="ghost">Editar</Button></td></tr>)}</tbody></table></div></CardContent></Card>}
    {tab==='perfis'&&<div className="grid gap-4 md:grid-cols-3">{[{title:'Logística',desc:'Aprovador. Analisa solicitações e executa aprovações autorizadas.',Icon:ShieldCheck},{title:'Operador',desc:'Executa operação e poderá finalizar/cancelar conforme autorização.',Icon:Users},{title:'TI',desc:'Administra usuários, perfis, permissões e aprovadores.',Icon:UserRoundCog}].map(p=><Card key={p.title}><CardContent><span className="inline-flex rounded-xl bg-corporate-50 p-3 text-corporate-700"><p.Icon size={22}/></span><h3 className="mt-4 text-lg font-bold text-navy-900">{p.title}</h3><p className="mt-2 min-h-[56px] text-sm leading-relaxed text-slate-500">{p.desc}</p><Button className="mt-4" variant="outline" size="sm" disabled>Configurar perfil</Button></CardContent></Card>)}</div>}
    {tab==='permissoes'&&<Card><CardContent className="p-0"><div className="p-5"><h3 className="font-bold text-navy-900">Matriz de permissões prevista</h3><p className="mt-1 text-xs text-slate-500">É uma representação visual; a autorização de cada endpoint deve permanecer no backend.</p></div><div className="overflow-table"><table className="admin-table"><thead><tr><th>Permissão</th><th>Logística</th><th>Operador</th><th>TI</th></tr></thead><tbody>{permissions.map(p=><tr key={p.feature}><td className="font-semibold">{p.feature}</td>{(['LOGISTICA','OPERADOR','TI'] as const).map(role=><td key={role}><Badge variant={p[role]?'green':'neutral'}>{p[role]?'Permitido':'Restrito'}</Badge></td>)}</tr>)}</tbody></table></div></CardContent></Card>}
    {tab==='aprovadores'&&<Card><CardContent><div className="flex items-start gap-3"><span className="rounded-xl bg-slate-100 p-3 text-slate-500"><Ban size={22}/></span><div><h3 className="font-bold text-navy-900">Configuração de aprovadores</h3><p className="mt-2 text-sm leading-relaxed text-slate-500">A interface está preparada para a definição dos aprovadores da Logística. Não é possível consultar ou salvar configurações reais sem os endpoints administrativos do backend.</p><Button className="mt-5" disabled><Plus size={16}/> Adicionar aprovador</Button></div></div></CardContent></Card>}
    {!tabs.some(t=>t.id===tab)&&<Card><CardContent>Seção não encontrada.</CardContent></Card>}
  </>;
}
