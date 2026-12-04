import { AlertTriangle, CloudOff, Info } from 'lucide-react';
import { isDemo } from '@/services/config';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
export function DemoNotice() {
  if (!isDemo) return null;
  return <div data-testid="demo-notice" className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950"><AlertTriangle className="mt-0.5 shrink-0 text-amber-700" size={18}/><span><strong>Modo demonstração</strong> — dados fictícios. Nenhuma solicitação, aprovação ou alteração é enviada ao servidor.</span></div>;
}
export function IntegrationNotice() {return <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700"><Info className="mt-0.5 shrink-0" size={18}/> As operações reais serão habilitadas após a integração e validação dos endpoints documentados no OpenAPI do backend.</div>;}
export function NetworkNotice() {
  const online = useNetworkStatus();
  if (online) return null;
  return <div data-testid="offline-notice" role="status" className="sticky top-0 z-50 flex items-center justify-center gap-2 bg-rose-50 px-4 py-2 text-center text-sm font-semibold text-rose-800"><CloudOff size={17}/> Sem conexão. Consultas e confirmações estão indisponíveis.</div>;
}
