import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Home } from '@/modules/public-requests/Home';
import { RequestWizard } from '@/modules/public-requests/RequestWizard';
import { Install } from '@/modules/public-requests/Install';
import { Offline } from '@/modules/public-requests/Offline';
import { Login } from '@/modules/auth/Login';
import { PwaController } from '@/pwa/PwaController';
import { isDemo } from '@/services/config';
const DemoAdminRoutes = lazy(() => import('@/app/DemoAdminRoutes'));
export function App() {
  return <><Routes>
    <Route element={<PublicLayout/>}>
      <Route index element={<Home/>}/>
      <Route path="solicitar" element={<RequestWizard/>}/>
      <Route path="instalar" element={<Install/>}/>
      <Route path="offline" element={<Offline/>}/>
      <Route path="admin/login" element={<Login/>}/>
      <Route path="admin/*" element={<Navigate to="/admin/login" replace/>}/>
      <Route path="*" element={<Navigate to="/" replace/>}/>
    </Route>
    {isDemo && <Route path="demonstracao/*" element={<Suspense fallback={<div className="p-6 text-sm text-slate-500">Abrindo demonstração...</div>}><DemoAdminRoutes/></Suspense>}/>}
  </Routes><PwaController/></>;
}
