import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { DemoRoleProvider } from './demo-context';
import { Administration } from './Administration';
describe('Autorização visual por perfil',()=>{
  it('impede administração para perfil Logística',()=>{
    render(<DemoRoleProvider><MemoryRouter initialEntries={['/demonstracao/administracao/usuarios']}><Routes><Route path="/demonstracao/administracao/:tab" element={<Administration/>}/></Routes></MemoryRouter></DemoRoleProvider>);
    expect(screen.getByText('Administração exclusiva da TI')).toBeInTheDocument();
    expect(screen.queryByText('Usuários cadastrados')).not.toBeInTheDocument();
  });
});
