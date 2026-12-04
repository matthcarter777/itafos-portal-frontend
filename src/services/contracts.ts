/**
 * Integration boundary, not a declaration of the actual Datasul/Express contracts.
 * Implement a concrete adapter ONLY after reading the backend's actual OpenAPI 3.1.
 * Public APIs must not expose finance, MLA or individual order balances.
 */
export type RequestMode = 'PARCIAL' | 'FINAL_SALDO';
export type PublicRequestInput = {
  mode: RequestMode;
  orders: { cnpj: string; orderNumber: string }[];
  quantityTon?: number;
  requestedDate: string;
  email: string;
  carrierCnpj: string;
  driverName: string;
  vehiclePlate: string;
};
export type ConfirmedRequest = { protocol: string; status: 'PENDENTE_APROVACAO' };
export interface PublicRequestAdapter { submit(data: PublicRequestInput): Promise<ConfirmedRequest> }
export interface AuthAdapter { login(email: string, password: string): Promise<void>; refresh(): Promise<void>; logout(): Promise<void> }
export const openApiStatus = 'Pendente: receber e conferir o OpenAPI 3.1 real do backend.';
export const publicRequestAdapter: PublicRequestAdapter = {
  async submit(_data: PublicRequestInput) { throw new Error('Envio indisponível: contrato real do backend ainda não integrado.'); }
};
export const authAdapter: AuthAdapter = {
  async login(_email: string, _password: string) { throw new Error('Login real indisponível: endpoints JWT/refresh não integrados.'); },
  async refresh() { throw new Error('Refresh indisponível: contrato de tokens não integrado.'); },
  async logout() { /* Without authenticated state there is nothing to clear. */ }
};
