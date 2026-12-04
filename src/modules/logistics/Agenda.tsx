import { useMemo, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Truck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Details } from '@/modules/requests/Requests';
import { dateBR, demoRequests, statusVariant, type DemoRequest } from '@/modules/administration/demo-data';
import { localToday } from '@/schemas/request.schema';
const weekdays=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
type View='dia'|'semana'|'mes';
function fromIso(v:string) {return new Date(`${v}T12:00:00`);}
function toIso(d:Date) {return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function addDays(v:string,amt:number) {const d=fromIso(v);d.setDate(d.getDate()+amt);return toIso(d);}
function monthName(v:string) {return new Intl.DateTimeFormat('pt-BR',{month:'long',year:'numeric'}).format(fromIso(v));}
function getMonthDays(v:string) {
  const d=fromIso(v);d.setDate(1);
  const weekday=(d.getDay()+6)%7;
  d.setDate(1-weekday);
  return Array.from({length:42},(_,i)=>addDays(toIso(d),i));
}
export function Agenda() {
  const [view,setView]=useState<View>('mes');
  const [cursor,setCursor]=useState(localToday());
  const [status,setStatus]=useState('Todos');
  const [selected,setSelected]=useState<DemoRequest|null>(null);
  const filtered=useMemo(()=>demoRequests.filter(r=>status==='Todos'||r.status===status),[status]);
  const dates=useMemo(()=>view==='mes'?getMonthDays(cursor):view==='semana'?Array.from({length:7},(_,i)=>addDays(cursor,-((fromIso(cursor).getDay()+6)%7)+i)):[cursor],[cursor,view]);
  const month=cursor.substring(0,7);
  const visible=dates.map(d=>({date:d,events:filtered.filter(r=>r.requestedDate===d)}));
  function move(delta:number) {if(view==='dia')setCursor(addDays(cursor,delta));if(view==='semana')setCursor(addDays(cursor,delta*7));if(view==='mes') {const d=fromIso(cursor);const wantedDay=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+delta);const nextMonth=d.getMonth();d.setDate(Math.min(wantedDay,new Date(d.getFullYear(),nextMonth+1,0).getDate()));setCursor(toIso(d));}}
  return <><div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow">PLANEJAMENTO</p><h2 className="section-title mt-2">Agenda de carregamentos</h2><p className="mt-2 text-sm text-slate-500">Visões diária, semanal e mensal com eventos demonstrativos.</p></div><Badge variant="amber">Sem sincronização real</Badge></div><Card><CardContent><div className="flex flex-wrap items-center justify-between gap-4"><div className="flex items-center gap-2"><span className="rounded-lg bg-corporate-50 p-2 text-corporate-700"><CalendarDays size={21}/></span><h3 className="text-lg font-bold capitalize text-navy-900">{view==='dia'?dateBR(cursor):monthName(cursor)}</h3></div><div className="flex flex-wrap gap-2"><select aria-label="Filtrar situação da agenda" className="h-10 max-w-full rounded-lg border border-slate-200 bg-white px-3 text-xs" value={status} onChange={e=>setStatus(e.target.value)}>{['Todos','Pendente de aprovação','Aprovado (aguardando)','Em carregamento','Finalizado','Cancelado'].map(s=><option key={s}>{s}</option>)}</select><div className="flex overflow-hidden rounded-lg border border-slate-200">{(['dia','semana','mes'] as const).map(v=><button type="button" key={v} className={`px-3 py-2 text-xs font-semibold capitalize ${view===v?'bg-navy-900 text-white':'bg-white text-slate-600'}`} onClick={()=>setView(v)}>{v==='mes'?'Mês':v==='semana'?'Semana':'Dia'}</button>)}</div><Button variant="outline" size="icon" aria-label="Período anterior" onClick={()=>move(-1)}><ChevronLeft size={17}/></Button><Button variant="outline" size="icon" aria-label="Próximo período" onClick={()=>move(1)}><ChevronRight size={17}/></Button></div></div><div className="mt-6"><div className={`grid ${view==='dia'?'grid-cols-1':'grid-cols-7'} overflow-hidden rounded-xl border border-slate-200`}>{view!=='dia'&&weekdays.map(w=><div key={w} className="border-b border-slate-200 bg-slate-50 py-3 text-center text-xs font-bold text-slate-500">{w}</div>)}{visible.map(({date,events})=><div key={date} className={`min-w-0 border-b border-r border-slate-100 p-1.5 sm:p-2 ${view==='mes'?'min-h-[105px]':view==='dia'?'min-h-[210px]':'min-h-[160px]'} ${date.substring(0,7)!==month&&view==='mes'?'bg-slate-50/70':''}`}><div className="mb-2 flex items-center justify-between"><span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${date===localToday()?'bg-corporate-600 text-white':'text-slate-500'}`}>{Number(date.slice(-2))}</span></div>{events.map(r=><button key={r.protocol} type="button" onClick={()=>setSelected(r)} className="mb-1 w-full truncate rounded-md border-l-2 border-corporate-600 bg-corporate-50 px-1.5 py-1 text-left text-[10px] font-semibold text-navy-900 sm:text-xs" title={`${r.protocol} · ${r.client}`}><span className="hidden sm:inline">{r.protocol}</span><span className="sm:hidden">•</span></button>)}</div>)}</div></div><div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500"><span><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-corporate-600"/>{filtered.length} registros fictícios no total</span><span>Selecione um carregamento para ver detalhes.</span></div></CardContent></Card><div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{filtered.filter(r=>r.requestedDate===cursor).map(r=><Card key={r.protocol}><CardContent><div className="flex items-center justify-between"><Truck size={20} className="text-corporate-700"/><Badge variant={statusVariant(r.status)}>{r.status}</Badge></div><h3 className="mt-4 font-bold text-navy-900">{r.protocol} · {r.client}</h3><p className="mt-2 text-xs text-slate-500">{r.quantity.toLocaleString('pt-BR')} ton · {r.vehicle}</p><Button className="mt-4" variant="outline" size="sm" onClick={()=>setSelected(r)}>Ver detalhes</Button></CardContent></Card>)}</div>{selected&&<Details item={selected} onClose={()=>setSelected(null)}/>}</>;
}
