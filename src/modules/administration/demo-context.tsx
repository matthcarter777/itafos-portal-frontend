import { createContext, useContext, useState, type ReactNode } from 'react';
import type { DemoRole } from './demo-data';
const Ctx = createContext<{role:DemoRole;setRole:(role:DemoRole)=>void}|null>(null);
export function DemoRoleProvider({children}:{children:ReactNode}) {
  const [role,setRole]=useState<DemoRole>('LOGISTICA');
  return <Ctx.Provider value={{role,setRole}}>{children}</Ctx.Provider>;
}
export function useDemoRole() {const ctx=useContext(Ctx);if(!ctx)throw new Error('Demo context not set');return ctx;}
