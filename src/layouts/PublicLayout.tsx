import { Link, NavLink, Outlet } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Brand } from '@/components/shared/Brand';
import { Button } from '@/components/ui/button';
import { NetworkNotice } from '@/components/shared/Banners';
export function PublicLayout() {
  const [open, setOpen] = useState(false);
  const links = [{to:'/',text:'Início'},{to:'/solicitar',text:'Nova solicitação'},{to:'/instalar',text:'Instalar aplicativo'}];
  return <div className="min-h-screen bg-[#f5f8fa] text-slate-700 safe-top">
    <NetworkNotice/>
    <header className="relative z-20 border-b border-slate-100 bg-white"><div className="main-container flex h-[76px] items-center justify-between gap-4"><Brand/><nav aria-label="Navegação pública" className="hidden items-center gap-8 lg:flex">{links.map(l=><NavLink key={l.to} to={l.to} end={l.to==='/'} className={({isActive})=>`text-sm font-semibold ${isActive?'text-corporate-700':'text-slate-600 hover:text-navy-900'}`}>{l.text}</NavLink>)}</nav><div className="hidden items-center gap-3 sm:flex"><Button asChild variant="outline" size="sm"><Link to="/admin/login">Acesso interno <ArrowUpRight size={15}/></Link></Button></div><button className="rounded-lg p-2 text-navy-900 lg:hidden" type="button" aria-label={open?'Fechar menu':'Abrir menu'} onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button></div>
      {open&&<nav className="main-container flex flex-col gap-1 border-t border-slate-100 py-3 lg:hidden" aria-label="Navegação móvel">{links.map(l=><Link key={l.to} to={l.to} onClick={()=>setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold hover:bg-slate-100">{l.text}</Link>)}<Link to="/admin/login" onClick={()=>setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold hover:bg-slate-100">Acesso interno</Link></nav>}</header>
    <main id="main"><Outlet/></main>
    <footer className="mt-12 border-t border-slate-200 bg-white"><div className="main-container flex flex-col justify-between gap-4 py-7 text-xs text-slate-500 md:flex-row"><span>Portal de Carregamentos Itafos · Interface FE-010 V2</span><div className="flex gap-5"><Link to="/instalar" className="hover:text-corporate-600">Instalação PWA</Link><Link to="/admin/login" className="hover:text-corporate-600">Acesso da Logística</Link></div></div></footer>
  </div>;
}
