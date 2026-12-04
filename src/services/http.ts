/** Infrastructure-only client. There are intentionally no invented business endpoints. */
export class ApiError extends Error {
  constructor(message: string, public readonly status?: number) { super(message); this.name = 'ApiError'; }
}
export type HttpOptions = { method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'; body?: unknown; token?: string; signal?: AbortSignal; timeoutMs?: number };
export async function apiRequest<T>(path: string, opts: HttpOptions = {}): Promise<T> {
  if (!path.startsWith('/api/')) throw new ApiError('Rota fora do proxy /api.');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), opts.timeoutMs ?? 15000);
  const abort = () => controller.abort();
  opts.signal?.addEventListener('abort', abort, { once: true });
  try {
    const response = await fetch(path, {
      method: opts.method ?? 'GET',
      headers: { 'Accept': 'application/json', ...(opts.body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...(opts.token ? { Authorization: `Bearer ${opts.token}` } : {}) },
      body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
      credentials: 'same-origin', cache: 'no-store', signal: controller.signal
    });
    if (!response.ok) {
      // Deliberately avoid leaking sensitive server payloads into UI/logs.
      throw new ApiError(response.status === 401 ? 'Sessão expirada ou autenticação necessária.' : 'Falha na comunicação com o servidor.', response.status);
    }
    if (response.status === 204) return undefined as T;
    return (await response.json()) as T;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (controller.signal.aborted) throw new ApiError('A requisição foi cancelada ou excedeu o tempo limite.');
    throw new ApiError('Não foi possível conectar ao servidor.');
  } finally {
    clearTimeout(timeout);
    opts.signal?.removeEventListener('abort', abort);
  }
}
