/**
 * Protección de la base de datos real.
 *
 * El proyecto Supabase de producción solo se usa desde el dominio oficial. En cualquier otro
 * lugar (localhost, red local, `vite preview`, scripts de Node) queda bloqueado, aunque `.env`
 * contenga sus credenciales, salvo que se defina VITE_ALLOW_PRODUCTION_DB="true".
 */
const PRODUCTION_SUPABASE_REF = 'khagzrjxoqwzqrikomrd';
const PRODUCTION_HOSTNAMES = new Set(['ideasycoloresgt.site', 'www.ideasycoloresgt.site']);

export const PRODUCTION_DB_BLOCKED_MESSAGE =
  'Base de datos de producción bloqueada fuera de ideasycoloresgt.site. ' +
  'Usa otro proyecto Supabase en .env o define VITE_ALLOW_PRODUCTION_DB="true" si es intencional.';

export function isProductionDbBlocked(
  supabaseUrl: string,
  hostname: string | undefined,
  allowFlag: unknown
): boolean {
  if (!supabaseUrl.toLowerCase().includes(PRODUCTION_SUPABASE_REF)) return false;
  if (hostname && PRODUCTION_HOSTNAMES.has(hostname.toLowerCase())) return false;
  return allowFlag !== 'true';
}

/** Para scripts de Node: termina el proceso antes de tocar producción sin permiso explícito. */
export function exitIfProductionDbBlocked(supabaseUrl: string): void {
  if (isProductionDbBlocked(supabaseUrl, undefined, process.env.VITE_ALLOW_PRODUCTION_DB)) {
    console.error(`⛔ ${PRODUCTION_DB_BLOCKED_MESSAGE}`);
    process.exit(1);
  }
}
