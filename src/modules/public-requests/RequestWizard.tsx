import { useEffect, useState } from 'react';
import { useFieldArray, useForm, type FieldPath } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Check, ChevronLeft, CircleCheck, ClipboardList, Mail, Package, Plus, ShieldCheck, Trash2, Truck, WifiOff } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { DemoNotice, IntegrationNotice } from '@/components/shared/Banners';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { canWrite, isDemo } from '@/services/config';
import { localToday, parseTon, requestDefaults, requestSchema, type RequestForm } from '@/schemas/request.schema';

const steps = [{title:'Modalidade e pedidos',Icon:Package},{title:'Agendamento',Icon:CalendarDays},{title:'Transporte',Icon:Truck},{title:'Revisão',Icon:Check}];
const stepFields: FieldPath<RequestForm>[][] = [['mode','orders','quantityTon'], ['email','requestedDate'], ['carrierCnpj','driverName','vehiclePlate']];

export function RequestWizard() {
  const [step,setStep] = useState(0);
  const [previewComplete,setPreviewComplete] = useState(false);
  const [sendError,setSendError] = useState('');
  const online = useNetworkStatus();
  const form = useForm<RequestForm>({resolver:zodResolver(requestSchema), defaultValues:requestDefaults, mode:'onBlur'});
  const {register,watch,formState:{errors,isDirty},trigger,getValues,handleSubmit,setValue,control,setError,clearErrors} = form;
  const {fields,append,remove,replace} = useFieldArray({control,name:'orders'});
  const mode = watch('mode');
  const values = watch();
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('itafos:form-dirty',{detail:isDirty}));
    return () => window.dispatchEvent(new CustomEvent('itafos:form-dirty',{detail:false}));
  },[isDirty]);

  function selectMode(next:'PARCIAL'|'FINAL_SALDO') {
    if(next === mode) return;
    setValue('mode',next,{shouldDirty:true});
    replace([{cnpj:'',orderNumber:''}]);
    setValue('quantityTon','',{shouldDirty:true});
    clearErrors();
  }
  async function next() {
    const valid = await trigger(stepFields[step]);
    if (!valid) return;
    const current = getValues();
    if(step===0 && current.mode==='PARCIAL' && (!Number.isFinite(parseTon(current.quantityTon??'')) || parseTon(current.quantityTon??'')<=0)) {
      setError('quantityTon',{message:'Informe uma quantidade maior que zero.'}); return;
    }
    if(step===0 && current.mode==='FINAL_SALDO') {
      const ids=current.orders.map(o=>o.cnpj.replace(/\D/g,'')+':'+o.orderNumber.trim());
      if(new Set(ids).size!==ids.length) {setError('orders',{message:'Não repita o mesmo pedido.'});return;}
    }
    setStep(s=>s+1);
    window.scrollTo({top:0,behavior:'smooth'});
  }
  function previous() {setStep(s=>Math.max(0,s-1));window.scrollTo({top:0,behavior:'smooth'});}
  function confirm(_data: RequestForm) {
    if(isDemo) {setPreviewComplete(true);return;}
    setSendError('Envio indisponível: a integração com o endpoint real de solicitações ainda não foi validada.');
  }

  if(previewComplete) return <div className="main-container max-w-3xl py-14"><Card><CardContent className="p-8 text-center sm:p-12"><span className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><ClipboardList size={38}/></span><Badge variant="amber" className="mt-6">PRÉVIA · SEM ENVIO</Badge><h1 className="mt-4 text-2xl font-bold text-navy-900">Formulário revisado</h1><p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600">Você concluiu a demonstração visual. <strong>Nenhuma solicitação foi criada e nenhum protocolo foi gerado.</strong> Na integração real, o protocolo e o status Pendente de aprovação serão apresentados apenas após confirmação do backend.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Button variant="outline" onClick={()=>{setPreviewComplete(false);setStep(3);}}>Voltar à revisão</Button><Button asChild><Link to="/">Página inicial</Link></Button></div></CardContent></Card></div>;

  return <div className="main-container max-w-5xl py-9 md:py-12">
    <Link to="/" className="mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-navy-900"><ArrowLeft size={16}/> Voltar ao início</Link>
    <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="eyebrow">SOLICITAÇÃO DE CARREGAMENTO</p><h1 className="section-title mt-2">Nova solicitação</h1><p className="mt-2 text-sm text-slate-500">Preencha os dados em quatro etapas. Não é necessário login.</p></div><Badge variant="blue">Etapa {step+1} de 4</Badge></div>
    <div className="mb-7 grid grid-cols-4 gap-2" aria-label="Etapas da solicitação">{steps.map((item,i)=><div key={item.title} className="min-w-0"><div className={`mb-2 h-1.5 rounded-full ${i<=step?'bg-corporate-600':'bg-slate-200'}`}/><div className={`flex items-center gap-2 text-xs font-bold ${i===step?'text-navy-900':'text-slate-400'}`}><item.Icon size={15} className="shrink-0"/><span className="hidden sm:inline">{item.title}</span><span className="sm:hidden">{i+1}</span></div></div>)}</div>
    <div className="mb-5"><DemoNotice/></div>
    <form onSubmit={handleSubmit(confirm)} noValidate>
      <Card><CardContent className="p-5 sm:p-8">
        {step===0 && <div><div className="mb-7"><h2 className="text-xl font-bold text-navy-900">Qual é a modalidade?</h2><p className="mt-1 text-sm text-slate-500">Selecione como deseja utilizar o saldo dos pedidos.</p></div><div className="grid gap-3 md:grid-cols-2">
          {([{id:'PARCIAL',label:'Carregamento parcial',detail:'Informe um pedido e a quantidade desejada em toneladas.',Icon:ClipboardList},{id:'FINAL_SALDO',label:'Final de saldo',detail:'Utilize integralmente o saldo elegível de um ou mais pedidos.',Icon:CircleCheck}] as const).map(opt=><button type="button" key={opt.id} onClick={()=>selectMode(opt.id)} aria-pressed={mode===opt.id} className={`flex gap-4 rounded-2xl border-2 p-4 text-left transition-colors ${mode===opt.id?'border-corporate-600 bg-corporate-50':'border-slate-200 hover:border-slate-300'}`}><opt.Icon className={`shrink-0 ${mode===opt.id?'text-corporate-700':'text-slate-400'}`} size={23}/><span><strong className="block text-sm text-navy-900">{opt.label}</strong><span className="mt-1 block text-xs leading-relaxed text-slate-500">{opt.detail}</span></span></button>)}</div>
          <div className="mb-4 mt-8 flex items-center justify-between"><div><h3 className="text-base font-bold text-navy-900">{mode==='PARCIAL'?'Pedido':'Pedidos para final de saldo'}</h3><p className="mt-1 text-xs text-slate-500">Informe os dados exatamente como constam no pedido.</p></div>{mode==='FINAL_SALDO'&&<Button type="button" variant="outline" size="sm" onClick={()=>append({cnpj:'',orderNumber:''})}><Plus size={16}/> Adicionar pedido</Button>}</div>
          <div className="space-y-3">{fields.map((field,index)=><div key={field.id} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"><div className="mb-3 flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-wide text-slate-500">Pedido {index+1}</span>{mode==='FINAL_SALDO'&&fields.length>1&&<button type="button" aria-label={`Remover pedido ${index+1}`} className="flex items-center gap-1 text-xs font-semibold text-rose-600" onClick={()=>remove(index)}><Trash2 size={14}/> Remover</button>}</div><div className="grid gap-4 md:grid-cols-2"><div><label className="field-label" htmlFor={`cnpj-${index}`}>CNPJ do cliente</label><Input id={`cnpj-${index}`} placeholder="00.000.000/0000-00" inputMode="numeric" maxLength={20} {...register(`orders.${index}.cnpj`)}/>{errors.orders?.[index]?.cnpj&&<p className="field-error">{errors.orders[index]?.cnpj?.message}</p>}</div><div><label className="field-label" htmlFor={`order-${index}`}>Número do pedido</label><Input id={`order-${index}`} placeholder="Ex.: 6666" {...register(`orders.${index}.orderNumber`)}/>{errors.orders?.[index]?.orderNumber&&<p className="field-error">{errors.orders[index]?.orderNumber?.message}</p>}</div></div></div>)}</div>
          {errors.orders?.message&&<p className="field-error">{errors.orders.message}</p>}
          {mode==='PARCIAL'&&<div className="mt-5 max-w-sm"><label className="field-label" htmlFor="quantity">Quantidade desejada (ton)</label><div className="relative"><Input id="quantity" inputMode="decimal" placeholder="Ex.: 25,500" className="pr-14" {...register('quantityTon')}/><span className="pointer-events-none absolute right-4 top-3 text-sm font-semibold text-slate-400">ton</span></div><p className="field-help">A disponibilidade e o crédito serão verificados exclusivamente pelo backend.</p>{errors.quantityTon&&<p className="field-error">{errors.quantityTon.message}</p>}</div>}
          {mode==='FINAL_SALDO'&&<div className="mt-4 flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs leading-relaxed text-blue-900"><ShieldCheck className="shrink-0" size={17}/> A quantidade não pode ser digitada. O backend determinará os saldos integrais elegíveis e validará matriz, produto, estabelecimento, frete e destino.</div>}
        </div>}
        {step===1&&<div><div className="mb-7"><h2 className="text-xl font-bold text-navy-900">Quando pretende carregar?</h2><p className="mt-1 text-sm text-slate-500">Informe uma data desejada e o e-mail para notificações.</p></div><div className="grid gap-5 md:grid-cols-2"><div><label className="field-label" htmlFor="requested-date">Data pretendida</label><Input id="requested-date" type="date" min={localToday()} {...register('requestedDate')}/>{errors.requestedDate&&<p className="field-error">{errors.requestedDate.message}</p>}</div><div><label className="field-label" htmlFor="email">E-mail de contato</label><Input id="email" type="email" placeholder="contato@empresa.com.br" {...register('email')}/>{errors.email&&<p className="field-error">{errors.email.message}</p>}</div></div><div className="mt-6 flex items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-600"><Mail size={19} className="shrink-0 text-corporate-700"/>As atualizações de status serão comunicadas por e-mail quando o serviço correspondente estiver integrado. A data é uma preferência, não uma confirmação de agendamento.</div></div>}
        {step===2&&<div><div className="mb-7"><h2 className="text-xl font-bold text-navy-900">Dados do transporte</h2><p className="mt-1 text-sm text-slate-500">Informe a empresa transportadora e a identificação do veículo.</p></div><div className="grid gap-5 md:grid-cols-2"><div className="md:col-span-2"><label htmlFor="carrier" className="field-label">CNPJ da transportadora</label><Input id="carrier" placeholder="00.000.000/0000-00" inputMode="numeric" className="md:max-w-md" {...register('carrierCnpj')}/>{errors.carrierCnpj&&<p className="field-error">{errors.carrierCnpj.message}</p>}</div><div><label htmlFor="driver" className="field-label">Nome do motorista</label><Input id="driver" placeholder="Nome completo" {...register('driverName')}/>{errors.driverName&&<p className="field-error">{errors.driverName.message}</p>}</div><div><label htmlFor="plate" className="field-label">Placa do veículo</label><Input id="plate" placeholder="ABC1D23" maxLength={8} style={{textTransform:'uppercase'}} {...register('vehiclePlate')}/>{errors.vehiclePlate&&<p className="field-error">{errors.vehiclePlate.message}</p>}</div></div></div>}
        {step===3&&<div><div className="mb-7"><h2 className="text-xl font-bold text-navy-900">Revise sua solicitação</h2><p className="mt-1 text-sm text-slate-500">Confira os dados antes de prosseguir.</p></div><div className="grid gap-4 md:grid-cols-2"><ReviewSection title="Modalidade" Icon={ClipboardList}><p className="font-semibold">{values.mode==='PARCIAL'?'Carregamento parcial':'Final de saldo'}</p>{values.mode==='PARCIAL'&&<p>Volume solicitado: <strong>{values.quantityTon} ton</strong></p>}{values.mode==='FINAL_SALDO'&&<p>Volume total: calculado e confirmado apenas pela API real.</p>}</ReviewSection><ReviewSection title="Agendamento" Icon={CalendarDays}><p>Data pretendida: <strong>{values.requestedDate?.split('-').reverse().join('/')}</strong></p><p>E-mail: <strong className="break-all">{values.email}</strong></p></ReviewSection><ReviewSection title="Pedidos informados" Icon={Package}>{values.orders.map((o,i)=><p key={`${o.cnpj}:${o.orderNumber}:${i}`} className="mb-1"><strong>#{o.orderNumber}</strong> · CNPJ {o.cnpj}</p>)}</ReviewSection><ReviewSection title="Transporte" Icon={Truck}><p>Transportadora: <strong>{values.carrierCnpj}</strong></p><p>Motorista: <strong>{values.driverName}</strong></p><p>Placa: <strong>{values.vehiclePlate.toUpperCase()}</strong></p></ReviewSection></div><div className="mt-5"><IntegrationNotice/></div>{!online&&<p className="field-error mt-3 flex items-center gap-2"><WifiOff size={17}/> É necessária conexão ativa para confirmar.</p>}{sendError&&<p className="field-error mt-3" role="alert">{sendError}</p>}</div>}
      </CardContent></Card>
      <div className="mt-6 flex flex-col-reverse justify-between gap-3 sm:flex-row sm:items-center">{step>0?<Button variant="outline" type="button" onClick={previous}><ChevronLeft size={17}/> Voltar</Button>:<span className="text-xs text-slate-500">* Campos obrigatórios para prosseguir</span>}{step<3?<Button type="button" onClick={()=>void next()}>Continuar <ArrowRight size={17}/></Button>:isDemo?<Button type="submit"><Check size={17}/> Ver prévia (sem enviar)</Button>:<Button type="submit" disabled={!online || !canWrite} title="Integração real pendente"><ShieldCheck size={17}/> Confirmar solicitação</Button>}</div>
    </form>
  </div>;
}
function ReviewSection({title,Icon,children}:{title:string;Icon:typeof Package;children:React.ReactNode}) {return <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4"><div className="mb-3 flex items-center gap-2 text-navy-900"><Icon size={18} className="text-corporate-700"/><h3 className="text-sm font-bold">{title}</h3></div><div className="space-y-1.5 text-xs leading-relaxed text-slate-600">{children}</div></div>;}
