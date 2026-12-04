/** Lazy-loaded only during local demo; this module must not provide production routes. */
import { Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from '@/layouts/AdminLayout';
import { Dashboard } from '@/modules/dashboard/Dashboard';
import { Requests } from '@/modules/requests/Requests';
import { Approvals } from '@/modules/approvals/Approvals';
import { Agenda } from '@/modules/logistics/Agenda';
import { Administration } from '@/modules/administration/Administration';
export default function DemoAdminRoutes() {
  return <Routes><Route element={<AdminLayout/>}>
    <Route index element={<Navigate to="dashboard" replace/>}/>
    <Route path="dashboard" element={<Dashboard/>}/>
    <Route path="solicitacoes" element={<Requests/>}/>
    <Route path="aprovacoes" element={<Approvals/>}/>
    <Route path="agenda" element={<Agenda/>}/>
    <Route path="administracao/:tab" element={<Administration/>}/>
    <Route path="*" element={<Navigate to="dashboard" replace/>}/>
  </Route></Routes>;
}
