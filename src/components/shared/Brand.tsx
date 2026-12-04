import { PackageCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
export function Brand({light=false}: {light?: boolean}) {
  return <Link to="/" className="flex items-center gap-2.5" aria-label="Portal Itafos - página inicial">
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-corporate-600 text-white shadow-sm"><PackageCheck size={22} strokeWidth={2.1}/></span>
    <span className="flex flex-col leading-tight"><strong className={`text-base font-extrabold tracking-tight ${light ? 'text-white':'text-navy-900'}`}>Portal Itafos</strong><span className={`text-[11px] font-medium tracking-wide ${light?'text-slate-300':'text-slate-500'}`}>CARREGAMENTOS</span></span>
  </Link>;
}
