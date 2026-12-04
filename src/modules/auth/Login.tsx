import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LockKeyhole, LogIn, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Brand } from '@/components/shared/Brand';
import { DemoNotice } from '@/components/shared/Banners';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { authAdapter } from '@/services/contracts';
import { integrationReady, isDemo } from '@/services/config';
const schema = z.object({email:z.string().email('Informe um e-mail válido.'),password:z.string().min(1,'Informe sua senha.')});
type LoginForm = z.infer<typeof schema>;
export function Login() {
  const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<LoginForm>({resolver:zodResolver(schema)});
  const [error,setError]=useState('');
  const onSubmit=async (form:LoginForm)=>{setError('');try{await authAdapter.login(form.email,form.password);}catch(err){setError(err instanceof Error?err.message:'Erro de autenticação.');}};
  return <div className="main-container grid min-h-[72vh] max-w-5xl items-center gap-10 py-12 md:grid-cols-2"><div className="hidden md:block"><span className="inline-flex rounded-2xl bg-corporate-50 p-5 text-corporate-700"><ShieldCheck size={39}/></span><h1 className="mt-7 max-w-sm text-4xl font-extrabold tracking-tight text-navy-900">Gestão logística em um só lugar.</h1><p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">Acesso restrito à equipe autorizada para acompanhamento e aprovação de carregamentos.</p><div className="mt-8 flex gap-4 text-xs text-slate-500"><span>Logística</span><span>•</span><span>Operação</span><span>•</span><span>TI</span></div></div><div><Card><CardContent className="p-6 sm:p-9"><div className="mb-7"><Brand/><div className="mt-8 flex h-12 w-12 items-center justify-center rounded-xl bg-corporate-50 text-corporate-700"><LockKeyhole size={22}/></div><h2 className="mt-4 text-2xl font-bold text-navy-900">Acesso administrativo</h2><p className="mt-1 text-sm text-slate-500">Entre com as credenciais cadastradas no Portal.</p></div><form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4"><div><label htmlFor="login-email" className="field-label">E-mail</label><Input id="login-email" type="email" autoComplete="username" placeholder="usuario@empresa.com.br" {...register('email')}/>{errors.email&&<p className="field-error">{errors.email.message}</p>}</div><div><label htmlFor="login-password" className="field-label">Senha</label><Input id="login-password" type="password" autoComplete="current-password" {...register('password')}/>{errors.password&&<p className="field-error">{errors.password.message}</p>}</div>{error&&<p className="field-error" role="alert">{error}</p>}<Button disabled={isSubmitting||!integrationReady} type="submit" className="w-full"><LogIn size={17}/> Entrar</Button><p className="text-center text-xs text-slate-500">Autenticação real pendente de conferência do OpenAPI JWT/refresh.</p></form>{isDemo&&<div className="mt-6 border-t border-slate-100 pt-6"><DemoNotice/><Button asChild variant="outline" className="mt-4 w-full"><Link to="/demonstracao/dashboard">Explorar painel demonstrativo</Link></Button></div>}</CardContent></Card><Link to="/" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500"><ArrowLeft size={16}/> Voltar ao site</Link></div></div>;
}
