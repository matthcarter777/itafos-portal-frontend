# FE-010 V2 — Portal Itafos: Frontend React + PWA

## Objetivo

Atue como arquiteto frontend sênior e desenvolvedor especializado em React, TypeScript e Progressive Web Apps.

Criar o frontend inicial do **Portal de Carregamentos Itafos**, já preparado para funcionar como um PWA instalável em Android, iPhone e computadores.

O frontend deverá se integrar progressivamente ao backend Express + TypeScript existente, que utiliza PostgreSQL, TypeORM, autenticação JWT, Zod e OpenAPI.

O objetivo principal é disponibilizar uma experiência visual completa e responsiva, permitindo testar as jornadas do cliente e da Logística.

Não recriar nem substituir o backend existente.

## 1. Stack obrigatória

- React + TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- TanStack Query
- React Hook Form
- Zod
- Lucide React
- vite-plugin-pwa
- Workbox
- Vitest
- React Testing Library
- Playwright

Utilizar versões estáveis e compatíveis.

Organizar a aplicação por módulos funcionais, com componentes, hooks, schemas, serviços e tipos reutilizáveis.

## 2. Configuração PWA

Configurar vite-plugin-pwa com:

- Web App Manifest.
- Service Worker.
- Ícones 192x192 e 512x512.
- Ícone maskable.
- Apple Touch Icon.
- Nome: Portal Itafos.
- Nome curto: Itafos.
- display: standalone.
- start_url correspondente à rota inicial.
- scope adequado ao caminho de publicação.
- theme_color de acordo com a identidade visual corporativa.
- background_color.
- Manifest e recursos de instalação válidos.

Preparar a aplicação para publicação sob HTTPS.

Não utilizar dados sensíveis em recursos públicos armazenados em cache.

### Estratégia de cache

Utilizar Workbox para cache dos recursos estáticos versionados.

Permitir abertura da aplicação instalada quando houver recursos disponíveis localmente.

Implementar uma tela amigável de indisponibilidade de conexão.

Não armazenar em cache persistente:
- Respostas de autenticação.
- Tokens.
- Dados financeiros.
- Informações individuais dos pedidos Datasul.
- Dados de solicitações administrativas.
- Resultados de aprovação.
- Requisições POST, PATCH, PUT e DELETE.

Não implementar fila offline de operações de negócio.

Solicitações de carregamento, consultas ao Datasul e operações administrativas exigem conexão ativa.

A ausência de internet deve impedir a confirmação de operações, exibindo mensagem explicativa.

### Atualização do PWA

Implementar verificação de novas versões do frontend.

Quando houver atualização, apresentar ao usuário a opção de atualizar a aplicação.

Não recarregar automaticamente páginas com formulários em preenchimento.

Não perder informações digitadas devido à atualização do Service Worker.

Utilizar estratégia de atualização com confirmação do usuário.

## 3. Identidade visual Itafos

Aplicar identidade corporativa com:

- Azul-marinho.
- Verde corporativo.
- Branco e tons neutros.
- Componentes modernos.
- Cartões e formulários bem organizados.
- Navegação clara.
- Ícones Lucide.
- Layout mobile-first.

Utilizar o logotipo oficial Itafos quando estiver disponível entre os assets do projeto.

Não inventar uma versão oficial do logotipo.

Criar layouts compatíveis com:
- Smartphones.
- Tablets.
- Computadores.

Respeitar áreas seguras do iOS e layouts em modo standalone.

## 4. Área pública

O formulário público não exige login.

Criar as seguintes páginas:

### Home

- Logotipo Itafos.
- Título Portal de Carregamentos.
- Breve descrição do processo.
- Botão Nova solicitação.
- Acesso à área administrativa.
- Link para instruções de instalação do aplicativo.

### Solicitação — Modalidade

Permitir escolher:

**PARCIAL**

- Exatamente um pedido.
- CNPJ do cliente.
- Número do pedido.
- Quantidade desejada em toneladas.

**FINAL_SALDO**

- Um ou mais pedidos.
- Informar CNPJ e número de cada pedido.
- Adicionar e remover pedidos.
- Não permitir quantidade manual.
- Utilizar integralmente o saldo elegível calculado pelo backend.

O backend deverá validar os pedidos e a compatibilidade por matriz, produto, estabelecimento, frete e destino.

Não implementar essas regras apenas no frontend.

### Dados comuns

- E-mail de contato.
- Data pretendida para carregamento.

### Transporte

- CNPJ da transportadora.
- Nome do motorista.
- Placa do veículo.

### Revisão

Mostrar:
- Modalidade escolhida.
- Pedidos informados.
- Volume total confirmado pela API, quando autorizado pelo contrato público.
- Data pretendida.
- Transporte.
- E-mail.

Permitir voltar e editar os dados.

### Confirmação

Enviar a solicitação somente para o endpoint real do backend.

Em caso de sucesso:
- Exibir protocolo retornado.
- Informar status Pendente de aprovação.
- Mostrar mensagem de confirmação.

Não gerar protocolo local fictício como se fosse real.

Não apresentar ao público:
- Crédito disponível.
- Limites financeiros.
- Preço unitário.
- Saldo individual do pedido.
- MLA 500 ou MLA 21.
- Composição da matriz.

## 5. Área administrativa

Criar autenticação JWT integrada ao backend.

Implementar as páginas:

### Login

- E-mail.
- Senha.
- Tratamento de autenticação inválida.
- Controle de sessão expirada.

Integrar o fluxo real de refresh token do backend.

Não armazenar access tokens ou refresh tokens em localStorage.

### Dashboard

Exibir indicadores operacionais utilizando endpoints reais disponíveis.

Para indicadores ainda não implementados, apresentar estados vazios ou demonstração explicitamente identificada.

### Solicitações

Criar lista com:
- Protocolo.
- Cliente.
- Modalidade.
- Volume total.
- Data pretendida.
- Situação.
- Ações disponíveis.

Permitir consulta aos detalhes.

### Aprovações

Criar telas para aprovadores da Logística.

Exibir:
- Solicitações pendentes.
- Pedidos vinculados.
- Informações operacionais.
- Resultado das validações.
- Aprovação ou reprovação, somente quando os endpoints existirem.

### Agenda

Criar uma visualização inicial de calendário para carregamentos.

Preparar:
- Visão diária.
- Visão semanal.
- Visão mensal.
- Filtros por status.
- Detalhamento do carregamento.

Não permitir mudanças de status sem endpoint real e autorização.

### Administração

Criar páginas para:
- Usuários.
- Perfis.
- Permissões.
- Configuração de aprovadores.

Integrar os endpoints administrativos já existentes.

## 6. Navegação PWA

Na área pública mobile, utilizar navegação simples e formulários em etapas.

Na área interna:
- Menu lateral para desktop.
- Menu adaptado para dispositivos móveis.
- Cabeçalho com identificação do usuário.
- Acesso ao encerramento da sessão.

Considerar que o aplicativo poderá ser aberto diretamente pela tela inicial do celular.

Todas as rotas deverão funcionar quando abertas diretamente pelo navegador ou aplicativo instalado.

Configurar fallback SPA no servidor de publicação.

## 7. Integração HTTP

Inspecionar o OpenAPI 3.1 real do backend antes de integrar qualquer endpoint.

Não inventar contratos.

Criar:
- Cliente HTTP centralizado.
- Configuração de URL por ambiente.
- Tratamento padronizado de erros.
- Timeout.
- Tratamento de autenticação expirada.
- TanStack Query para consultas.
- Invalidação de cache em alterações.
- Tipos baseados nos contratos reais.

Preferir publicação frontend/backend sob a mesma origem, com proxy reverso para /api quando adequado.

No desenvolvimento, configurar proxy Vite para facilitar a integração com Express.

## 8. Modo demonstração

Para funcionalidades sem endpoints disponíveis:

- Permitir visualização das telas.
- Usar dados fictícios identificados.
- Criar mocks isolados da integração real.
- Exibir indicação de modo demonstração.
- Não apresentar operações fictícias como persistidas.
- Impedir uso de mocks em produção.

O usuário deverá distinguir claramente uma operação real de uma simulação.

## 9. Segurança

Não realizar consultas diretamente do navegador ao Datasul.

Não armazenar informações financeiras em cache offline.

Não utilizar localStorage para credenciais.

Não registrar tokens em logs.

Não expor dados internos na área pública.

Controlar menus pela permissão do usuário, mas manter o backend como responsável pela autorização real.

Não permitir que um PWA offline aprove, finalize ou confirme solicitações.

## 10. Testes

### Vitest + Testing Library

Implementar testes para:
- Validações dos formulários.
- Navegação entre etapas.
- Alternância PARCIAL / FINAL_SALDO.
- Inclusão e remoção de pedidos.
- Tratamento de erros.
- Login administrativo.
- Exibição de menus por perfil.
- Componentes e estados vazios.

### Playwright

Preparar testes ponta a ponta para:
- Solicitação pública.
- Fluxo administrativo.
- Navegação mobile.
- Erros de API.
- Responsividade.

### Testes PWA

Validar:
- Manifest.
- Ícones.
- Registro do Service Worker.
- Funcionamento do shell offline.
- Tratamento de falhas de rede.
- Atualização de versão.
- Retorno à conexão.
- Funcionamento em modo standalone, quando o ambiente permitir.

Não considerar a instalação no iPhone validada apenas por testes automatizados em desktop.

Documentar a necessidade de testes manuais em Android e Safari no iPhone.

## 11. Estrutura do projeto

Criar o frontend separado do backend:

```text
itafos-portal-frontend/
  public/
    icons/
    images/

  src/
    app/
    assets/
    components/
    layouts/
    pages/
    modules/
      public-requests/
      auth/
      dashboard/
      requests/
      approvals/
      logistics/
      administration/
    services/
    hooks/
    schemas/
    types/
    pwa/
    styles/
    tests/

  vite.config.ts
  package.json
  README.md
```

Organizar código e componentes reutilizáveis sem criar dependências circulares.

## 12. Entregáveis

Criar um frontend executável e responsivo contendo:

1. Estrutura React + TypeScript.
2. Configuração Tailwind e shadcn/ui.
3. PWA instalável com manifest e Service Worker.
4. Home pública.
5. Formulário PARCIAL.
6. Formulário FINAL_SALDO.
7. Etapa de transporte.
8. Revisão e confirmação.
9. Tela de protocolo.
10. Login administrativo.
11. Layout administrativo.
12. Listagem de solicitações.
13. Protótipo de aprovações.
14. Protótipo de agenda logística.
15. Administração de usuários e perfis.
16. Integração com endpoints disponíveis.
17. Testes automatizados.
18. README de instalação e publicação.

## 13. Verificação final

Executar:
- Instalação de dependências.
- Verificação de tipos TypeScript.
- Build.
- Lint.
- Testes unitários.
- Testes de integração disponíveis.
- Testes de navegação Playwright.
- Verificação dos arquivos PWA gerados.

Verificar as principais telas em resolução desktop e mobile.

Confirmar que o aplicativo não armazena respostas financeiras ou informações sensíveis em cache offline.

Entregar relatório com:
- Telas concluídas.
- Endpoints efetivamente integrados.
- Funcionalidades em demonstração.
- Resultado dos testes.
- Pendências de backend.
- Orientações de instalação Android/iPhone.
- Pendências para homologação e produção.

Não declarar funcionalidades como operacionais sem verificar a integração real.

A implementação deve priorizar um MVP visual funcional, mantendo a arquitetura preparada para a evolução completa do Portal Itafos.