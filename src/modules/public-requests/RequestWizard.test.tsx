import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { RequestWizard } from './RequestWizard';
const mount=()=>render(<MemoryRouter><RequestWizard/></MemoryRouter>);
describe('Jornada de solicitação',()=>{
  it('exibe modalidade parcial com um pedido e quantidade',()=>{
    mount();
    expect(screen.getByText('Nova solicitação')).toBeInTheDocument();
    expect(screen.getByLabelText(/Quantidade desejada/)).toBeInTheDocument();
    expect(screen.getAllByLabelText('CNPJ do cliente')).toHaveLength(1);
  });
  it('ao selecionar final de saldo remove quantidade e permite incluir/remover pedido',()=>{
    mount();
    fireEvent.click(screen.getByRole('button',{name:/Final de saldo/}));
    expect(screen.queryByLabelText(/Quantidade desejada/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button',{name:/Adicionar pedido/}));
    expect(screen.getAllByLabelText('CNPJ do cliente')).toHaveLength(2);
    fireEvent.click(screen.getByRole('button',{name:'Remover pedido 2'}));
    expect(screen.getAllByLabelText('CNPJ do cliente')).toHaveLength(1);
  });
  it('não passa à próxima etapa com pedido inválido',async()=>{
    mount();
    fireEvent.click(screen.getByRole('button',{name:/Continuar/}));
    expect(await screen.findByText('Informe um CNPJ válido.')).toBeInTheDocument();
    expect(screen.getByText('Qual é a modalidade?')).toBeInTheDocument();
  });
});
