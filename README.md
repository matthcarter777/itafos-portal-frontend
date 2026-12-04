# Portal Itafos — Carregamentos | Frontend FE-010 V2

Projeto frontend independente do backend Express + TypeScript / PostgreSQL existente.

**Situação da entrega:** MVP visual para desenvolvimento e demonstração. **Não homologado para produção.** Nenhum endpoint de negócio foi integrado: o repositório e o OpenAPI 3.1 real do backend não foram fornecidos nesta entrega. A interface não cria solicitações reais, não autentica, não aprova e não altera status.

## Tecnologias

React 18, TypeScript, Vite 6, Tailwind CSS 3, componentes locais no padrão shadcn/ui (Radix Slot, class-variance-authority), React Router 6, TanStack Query 5, React Hook Form, Zod 3, Lucide React, vite-plugin-pwa / Workbox, Vitest / Testing Library e Playwright.

## Requisitos

- Node.js 20.19+ ou 22.12+ (recomendado 22 LTS).
- npm com acesso ao registro para instalar dependências.
- Chromium e/ou Playwright browsers para testes E2E.
- HTTPS para instalação em dispositivos reais (exceto localhost).

## Rodando localmente

```bash
cp .env.example .env
npm install
npm run dev
```

Abra `http://localhost:5173/`. Por padrão, no ambiente **de desenvolvimento**, o app funciona como demonstração visual (`VITE_APP_MODE=demo`), sem comunicação com o Datasul ou backend. A página `/admin/login` dá acesso ao botão **Explorar painel demonstrativo**. Defina `VITE_APP_MODE=integrated` para desligar a demonstração — a funcionalidade permanecerá bloqueada até integrar os contratos reais.

> **Proteção de produção:** `isDemo` é definido como `import.meta.env.DEV && ...`. Mesmo que `VITE_APP_MODE=demo` seja usado durante o build, as rotas de demonstração não ficam habilitadas em produção.

## Scripts

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run typecheck` | TypeScript sem emissão |
| `npm run lint` | ESLint |
| `npm run test` | Testes Vitest / Testing Library |
| `npm run test:coverage` | Cobertura de testes |
| `npm run test:e2e` | Playwright desktop + mobile emulado |
| `npm run test:pwa` | Teste estático das proteções PWA |
| `npm run build` | Verificação de tipos + build de produção |
| `npm run preview` | Servir build compilado |
| `npm run check` | Checagens padrão (não inclui E2E) |

Na primeira execução do Playwright, instale os navegadores: `npx playwright install chromium`.

## Rotas

**Públicas:** `/`, `/solicitar`, `/instalar`, `/offline`, `/admin/login`.

**Apenas desenvolvimento com demo ligado:** `/demonstracao/dashboard`, `/demonstracao/solicitacoes`, `/demonstracao/aprovacoes`, `/demonstracao/agenda`, `/demonstracao/administracao/usuarios`, `/demonstracao/administracao/perfis`, `/demonstracao/administracao/permissoes`, `/demonstracao/administracao/aprovadores`.

**Área autenticada real:** intencionalmente não liberada. Implementar guarda de rotas e identidade após validação do OpenAPI de autenticação, refresh e permissões.

## Regras que já possuem interface

- **PARCIAL:** um pedido; CNPJ e número; quantidade de toneladas positiva informada pelo solicitante.
- **FINAL_SALDO:** um ou mais pedidos; inclusão/remoção de linhas; sem campo de quantidade manual. Saldos finais somente podem ser informados pelo backend.
- Dados comuns: e-mail, data pretendida.
- Transporte: CNPJ da transportadora, nome, placa.
- Revisão: exibição apenas dos dados fornecidos pelo usuário, nunca crédito, MLA, preço ou saldo individual do Datasul.
- Confirmação simulada: exibe **Prévia · sem envio**, não inventa protocolo nem status confirmado.
- Área interna: indicadores, filtros, detalhes, calendário diário/semanal/mensal, aprovações com botões desabilitados, usuários/perfis/permissões/aprovadores em demonstração.
- Perfis: Logística (aprovação), Operador (operação futura), TI (administração). A permissão verdadeira deverá ser imposta pelo backend.

### Regras obrigatórias ainda dependentes do backend

- API Datasul consultada **somente pelo backend**; entrada de cada pedido CNPJ + número.
- Validar `efetivado = Completo`, situação Aberto/Atendido Parcial, MLA 21 e MLA 500 aprovados, saldo elegível e limite de reservas.
- Na modalidade final, consolidar apenas saldo final integral por pedido, respeitando a matriz oficial, cliente/grupo, produto, estabelecimento, frete e destino.
- Garantir isolamento transacional/concorrência ao calcular `saldo API - solicitações ativas`, proibindo volume sobre-alocado.
- Crédito e compromissos do grupo: não usar `valor-limite-credito` como crédito disponível enquanto o ajuste da API Datasul não estiver implementado e validado.
- Persistir solicitações, gerar protocolo no servidor, aprovar/reprovar, executar alteração de status e disparar notificações.
- JWT, refresh/rotação de tokens, expiração e RBAC real via backend.

## Integração segura com a API existente

**Não são inventados endpoints.** Os arquivos `src/services/contracts.ts` e `src/services/http.ts` definem somente a fronteira de integração e o transporte HTTP genérico. `src/services/config.ts` mantém `integrationReady = false` até a comprovação dos contratos.

Para implementar, nesta ordem:

1. Receber o OpenAPI 3.1 efetivamente servido pelo backend existente (incluindo autenticação, refresh, erros, solicitações, aprovações e administração).
2. Relacionar operações documentadas aos módulos. Registrar quais ainda não existem.
3. Gerar/validar tipos e schemas de **resposta pública** com base no contrato e remover campos internos da serialização pública.
4. Criar adaptadores concretos (`PublicRequestAdapter`, `AuthAdapter`) usando `apiRequest` e os caminhos e payloads **reais** do OpenAPI.
5. Fazer testes contra ambiente de testes do Express, incluindo operações recusadas, timeout, expiração e refresh real.
6. Implementar guarda de rotas em memória ou sessão HTTP-only conforme contrato; não utilizar `localStorage`, `sessionStorage`, IndexedDB ou Cache Storage para tokens.
7. Somente depois dessas verificações, modificar `integrationReady` e habilitar operações reais com controle pelo backend.

O cliente HTTP tem timeout, requisições sem cache, `AbortSignal`, erros sanitizados e suporte a Bearer em memória. **Não há refresh implementado** pois o fluxo e o contrato reais não foram fornecidos; não assumir que a API usa cookie ou corpo JSON específico.

### Proxy e publicação

Desenvolvimento: configure `VITE_BACKEND_URL=http://localhost:3000` em `.env` para que o Vite redirecione `/api` ao Express. Isso não habilita operações até seus adapters estarem implementados.

Produção: preferir o mesmo domínio para frontend e backend; configurar proxy reverso para `/api` e fallback SPA para rotas frontend, sem interceptar APIs. Exemplo para Nginx em raiz:

```nginx
location /api/ {
    proxy_pass http://backend:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
}
location / {
    try_files $uri $uri/ /index.html;
}
```

O host precisa publicar os recursos PWA via HTTPS. Configure corretamente `VITE_BASE_PATH` se publicar sob subdiretório, e ajuste também o proxy/fallback do servidor.

## PWA e cache

- Manifest `standalone`, start_url/scope, cores de marca, ícones 192/512, maskable e Apple Touch Icon.
- O ícone criado para o protótipo é **um pictograma genérico**, não uma nova versão do logotipo oficial. Substitua pelo arquivo oficial autorizado assim que estiver disponível.
- Service Worker com **precache apenas dos arquivos estáticos gerados pelo build**; `runtimeCaching: []` e **nenhuma regra de cache para `/api`**.
- Sem cache persistente de consultas de pedido, saldos, dados financeiros, tokens, MLA ou administração; o cliente HTTP utiliza `cache: 'no-store'`.
- Sem fila offline de mutações. O PWA fornece apenas seu shell offline; operações reais devem exigir conexão.
- Atualização por **confirmação** (`registerType:'prompt'`). Formulário alterado bloqueia o botão de recarregamento e evita perda involuntária de dados.
- Instalação em Safari/iPhone requer **teste manual real**; os testes desktop não atestam funcionamento standalone no iOS.

## Segurança e implantação

- Não publicar dados fictícios como dados reais. Não usar mocks em produção.
- Não confiar em permissões de menu como autorização; validar no backend.
- Não consultar Datasul diretamente do navegador.
- Não colocar tokens na URL, nos logs nem no storage persistente.
- Habilitar HTTPS, cabeçalhos de segurança e política CSP compatível na borda de publicação.
- Revisar a validade dos CNPJs alfanuméricos de acordo com o contrato Datasul e a política fiscal aplicável antes de homologar a validação local (atualmente implementada para CNPJ numérico tradicional).
- Validar e-mail, data, placas, valores e duplicidades novamente no servidor.

## Estrutura resumida

```text
src/
  app/                     # composição e rotas
  components/ui/           # componentes reutilizáveis estilo shadcn
  components/shared/       # logomarca textual provisória, avisos
  layouts/                 # público e administrativo
  modules/                 # formulários, dashboard, solicitações,
                           # aprovações, agenda e administração
  services/                # cliente HTTP e contratos abstratos
  schemas/                 # validações Zod
  hooks/                   # conexão
  pwa/                     # atualização controlada do SW
  tests/                   # configurações e testes
public/icons/              # recursos do manifest
```

## Relatórios

Consulte [`docs/RELATORIO-IMPLEMENTACAO.md`](docs/RELATORIO-IMPLEMENTACAO.md) para o resultado das verificações e pendências.
