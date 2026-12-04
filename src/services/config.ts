/** Public demonstrations are never enabled in a production build. */
export const isDemo = import.meta.env.DEV && import.meta.env.VITE_APP_MODE !== 'integrated';
export const integrationReady = false; // FE-010: OpenAPI 3.1 not supplied; do not assume endpoint contracts.
export const canWrite = !isDemo && integrationReady;
