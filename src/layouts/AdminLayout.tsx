import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { BarChart3, CalendarDays, ChevronDown, ClipboardList, LogOut, Menu, ShieldCheck, SlidersHorizontal, Users, X } from 'lucide-react';
import { useState } from 'react';
import { Brand } from '@/components/shared/Brand';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DemoNotice, NetworkNotice } from '@/components/shared/Banners';
import { DemoRoleProvider, useDemoRole } from '@/modules/administration/demo-context';
import type { DemoRole } from '@/modules/administration/demo-data';
const menu = [
  {label:'Dashboard',Icon:BarChart3,path:'/demonstracao/dashboard',roles:['LOGISTICA','OPERADOR','TI']},
  {label:'Solicitações',Icon:ClipboardList,path:'/demonstracao/solicitacoes',roles:['LOGISTICA','OPERADOR','TI']},
  {label:'Aprovações',Icon:ShieldCheck,path:'/demonstracao/aprovacoes',roles:['LOGISTICA']},
  {label:'Agenda logística',Icon:CalendarDays,path:'/demonstracao/agenda',roles:['LOGISTICA','OPERADOR','TI']},
  {label:'Usuários',Icon:Users,path:'/demonstracao/administracao/usuarios',roles:['TI']},
  {label:'Perfis e permissões',Icon:SlidersHorizontal,path:'/demonstracao/administracao/perfis',roles:['TI']},
  {label:'Aprovadores',Icon:ShieldCheck,path:'/demonstracao/administracao/aprovadores',roles:['TI']},
] as const;
export function AdminLayout() {return <DemoRoleProvider><AdminShell/></DemoRoleProvider>;}
function AdminShell() {
  const [open,setOpen] = useState(false);
  const {role,setRole} = useDemoRole();
  const {pathname} = useLocation();
  const title = menu.find(m=>pathname===m.path)?.label??'Área administrativa';
  const permitted = menu.filter(m=>(m.roles as readonly string[]).includes(role));
  return <div className="min-h-screen bg-[#f5f8fa] safe-top"><NetworkNotice/>
    <aside className={`fixed inset-y-0 left-0 z-50 w-[264px] border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${open?'translate-x-0':'-translate-x-full'}`}><div className="flex h-[76px] items-center justify-between border-b border-slate-100 px-6"><Brand/><button className="lg:hidden" aria-label="Fechar menu" onClick={()=>setOpen(false)}><X/></button></div><div className="px-5 py-7"><p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">OPERAÇÃO</p><nav aria-label="Navegação administrativa" className="space-y-1">{permitted.map(m=><NavLink to={m.path} key={m.label} onClick={()=>setOpen(false)} className={({isActive})=>`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition-colors ${isActive?'bg-corporate-50 text-corporate-700':'text-slate-500 hover:bg-slate-100 hover:text-navy-900'}`}><m.Icon size={19}/>{m.label}</NavLink>)}</nav></div><div className="absolute bottom-0 w-full border-t border-slate-100 p-5"><div className="rounded-xl bg-slate-50 p-3"><p className="text-xs font-bold text-navy-900">Área de demonstração</p><p className="mt-1 text-[11px] leading-relaxed text-slate-500">Acesso fictício, sem autenticação real e sem alterações no backend.</p></div><Button asChild variant="ghost" size="sm" className="mt-3 w-full justify-start"><Link to="/admin/login"><LogOut size={16}/> Sair da prévia</Link></Button></div></aside>
    {open&&<button type="button" aria-label="Fechar navegação" className="fixed inset-0 z-40 bg-navy-950/50 lg:hidden" onClick={()=>setOpen(false)}/>}
    <div className="lg:pl-[264px]"><header className="sticky top-0 z-30 flex min-h-[76px] items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8"><div className="flex items-center gap-3"><button aria-label="Abrir menu" type="button" className="rounded-lg p-2 text-navy-900 lg:hidden" onClick={()=>setOpen(true)}><Menu/></button><div><h1 className="text-base font-bold text-navy-900 md:text-xl">{title}</h1><p className="hidden text-xs text-slate-400 sm:block">Painel operacional de carregamentos</p></div></div><div className="flex items-center gap-3"><Badge variant="amber" className="hidden md:inline-flex">DEMONSTRAÇÃO</Badge><label className="relative flex items-center gap-1.5 text-sm"><span className="hidden text-xs text-slate-500 sm:inline">Simular perfil:</span><select aria-label="Simular perfil" className="appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-3 pr-8 text-xs font-semibold text-navy-900" value={role} onChange={e=>setRole(e.target.value as DemoRole)}><option value="LOGISTICA">Logística</option><option value="OPERADOR">Operador</option><option value="TI">TI</option></select><ChevronDown size={13} className="pointer-events-none absolute right-2 text-slate-500"/></label><span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">DE</span></div></header><main className="mx-auto w-full max-w-[1450px] p-4 pb-16 sm:p-8"><div className="mb-6"><DemoNotice/></div><Outlet/></main></div>
  </div>;
}
