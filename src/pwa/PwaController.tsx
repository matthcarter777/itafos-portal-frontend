import { useEffect, useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { ArrowDownToLine, Check, RefreshCw, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

/** Prompt-only SW lifecycle: a dirty form cannot be reloaded on update. */
export function PwaController() {
  const [formDirty, setFormDirty] = useState(false);
  const [dismissOfflineReady, setDismissOfflineReady] = useState(false);
  const { offlineReady, needRefresh, updateServiceWorker } = useRegisterSW({
    onRegisterError(error) { if (import.meta.env.DEV) console.warn('PWA registration failed', error); }
  });
  useEffect(() => {
    const onDirty = (event: Event) => setFormDirty((event as CustomEvent<boolean>).detail);
    window.addEventListener('itafos:form-dirty', onDirty);
    return () => window.removeEventListener('itafos:form-dirty', onDirty);
  }, []);
  if (!needRefresh[0] && (!offlineReady[0] || dismissOfflineReady)) return null;
  return <div className="fixed bottom-4 left-4 right-4 z-[90] mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-4 shadow-hero safe-bottom" role="status">
    <div className="flex items-start gap-3"><span className="rounded-lg bg-corporate-50 p-2 text-corporate-700">{needRefresh[0]?<RefreshCw size={19}/>:<Check size={19}/>}</span><div className="min-w-0 flex-1"><strong className="text-sm text-navy-900">{needRefresh[0]?'Atualização disponível':'Aplicativo disponível offline'}</strong><p className="mt-1 text-xs leading-relaxed text-slate-600">{needRefresh[0]?(formDirty?'Conclua ou descarte o formulário antes de atualizar. Seus dados em preenchimento não serão recarregados.':'Uma nova versão está pronta. A atualização será aplicada somente com sua confirmação.'):'Os recursos visuais básicos podem abrir sem internet. Operações comerciais exigem conexão.'}</p></div></div>
    <div className="mt-3 flex justify-end gap-2">{needRefresh[0] ? <><Button size="sm" variant="ghost" onClick={()=>needRefresh[1](false)}>Depois</Button><Button size="sm" disabled={formDirty} onClick={()=>void updateServiceWorker(true)}><ArrowDownToLine size={15}/> Atualizar</Button></> : <Button size="sm" variant="ghost" onClick={()=>setDismissOfflineReady(true)}><X size={15}/> Fechar</Button>}</div>
  </div>;
}
