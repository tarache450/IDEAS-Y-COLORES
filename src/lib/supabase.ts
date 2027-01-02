import { createClient, Session, User } from '@supabase/supabase-js';
import { getDeobfuscatedCorporateEmail } from '../utils/security';
import { isProductionDbBlocked, PRODUCTION_DB_BLOCKED_MESSAGE } from './supabaseTarget';

const env: Record<string, any> =
  typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env
    : typeof process !== 'undefined' && process.env
    ? process.env
    : {};

const supabaseUrl: string =
  env.VITE_SUPABASE_URL || 'https://khagzrjxoqwzqrikomrd.supabase.co';
const supabaseAnonKey: string =
  env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtoYWd6cmp4b3F3enFyaWtvbXJkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE0NzAwOTUsImV4cCI6MjEwNzA0NjA5NX0.pUav2uMVkrKTs-iL4s5RLvrvLmfqUPnPtxjwsF-sQU0';

const isBlocked = isProductionDbBlocked(
  supabaseUrl,
  typeof window !== 'undefined' ? window.location.hostname : undefined,
  env.VITE_ALLOW_PRODUCTION_DB
);
if (isBlocked && typeof window !== 'undefined') {
  console.warn(`[Supabase] ${PRODUCTION_DB_BLOCKED_MESSAGE}`);
}

export const isSupabaseConfigured = Boolean(
  !isBlocked &&
    supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl !== 'https://your-project.supabase.co' &&
    supabaseAnonKey !== 'your-anon-key'
);

// Bloqueado: el cliente apunta a un dominio que nunca resuelve, así ninguna llamada llega a producción.
const clientUrl = isBlocked ? 'https://supabase-bloqueado.invalid' : supabaseUrl;
const clientKey = isBlocked ? 'bloqueado' : supabaseAnonKey;

export const supabase = createClient(clientUrl, clientKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export type QuoteStatus = 'new' | 'contacted' | 'in_progress' | 'quoted' | 'won' | 'lost';
export type QuotePriority = 'low' | 'normal' | 'high' | 'urgent';

export interface QuoteRequestPayload {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  space_type?: string;
  estimated_area?: string;
  desired_timeline?: string;
  location?: string;
  message?: string;
  source?: string;
}

export interface QuoteRequestRecord {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  phone: string;
  email: string | null;
  service: string | null;
  space_type: string | null;
  estimated_area: string | null;
  desired_timeline: string | null;
  location: string | null;
  message: string | null;
  status: QuoteStatus;
  priority: QuotePriority;
  source: string;
  budget_estimate: number | null;
  internal_notes: string | null;
  assigned_to: string | null;
  last_contacted_at: string | null;
}

export interface QuoteNote {
  id: string;
  quote_id: string;
  author_email: string;
  content: string;
  created_at: string;
}

export interface QuoteStats {
  total_leads: number;
  new_leads: number;
  contacted_leads: number;
  in_progress_leads: number;
  quoted_leads: number;
  won_leads: number;
  lost_leads: number;
  leads_last_30_days: number;
  total_won_revenue: number;
}

function sanitizeString(val?: unknown): string {
  if (typeof val !== 'string') return '';
  return val
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, '')
    .replace(/<embed\b[^<]*(?:(?!<\/embed>)<[^<]*)*<\/embed>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/javascript:/gi, '')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim();
}

/**
 * Inserts a new quote request into the quote_requests table.
 * Honors RLS with return=minimal (no select rights needed for anonymous users).
 */
export async function insertQuoteRequest(payload: QuoteRequestPayload): Promise<{ error: Error | null }> {
  try {
    if (!payload || typeof payload !== 'object') {
      return { error: new Error('Carga de datos inválida.') };
    }

    const cleanName = sanitizeString(payload.name);
    const cleanPhone = sanitizeString(payload.phone);

    if (cleanName.length < 2) {
      return { error: new Error('Nombre inválido: debe contener al menos 2 caracteres.') };
    }
    if (cleanName.length > 150) {
      return { error: new Error('Nombre excede el límite permitido de 150 caracteres.') };
    }
    if (cleanPhone.length < 6) {
      return { error: new Error('Teléfono inválido: debe contener al menos 6 caracteres.') };
    }
    if (cleanPhone.length > 30) {
      return { error: new Error('Teléfono excede el límite permitido de 30 caracteres.') };
    }

    if (!supabaseUrl || !supabaseAnonKey) {
      console.warn('[Supabase] Simulando guardado local (credenciales no detectadas)');
      return { error: null };
    }

    const { error } = await supabase
      .from('quote_requests')
      .insert([
        {
          name: cleanName,
          phone: cleanPhone,
          email: sanitizeString(payload.email) || null,
          service: sanitizeString(payload.service) || null,
          space_type: sanitizeString(payload.space_type) || null,
          estimated_area: sanitizeString(payload.estimated_area) || null,
          desired_timeline: sanitizeString(payload.desired_timeline) || null,
          location: sanitizeString(payload.location) || null,
          message: sanitizeString(payload.message) || null,
          status: 'new',
          priority: 'normal',
          source: payload.source || 'website',
        },
      ]);

    if (error) {
      console.error('[Supabase Insert Error]:', error);
      return { error: new Error(error.message) };
    }

    return { error: null };
  } catch (err: any) {
    console.error('[Supabase Unexpected Error]:', err);
    return { error: err instanceof Error ? err : new Error(String(err)) };
  }
}

// ============================================================================
// ADMIN / CRM METHODS (Requires Authenticated Supabase User)
// ============================================================================

const ADMIN_ALLOWLIST_EMAILS = new Set([
  getDeobfuscatedCorporateEmail(),
  'admin@ideasycoloresgt.site',
]);

/**
 * Verifies whether a Supabase user holds CRM admin privileges
 * (via server-controlled app_metadata.role or corporate allowlist).
 */
export function isAdminUser(
  user: Pick<User, 'email' | 'app_metadata'> | null | undefined
): boolean {
  if (!user) return false;
  const role = typeof user.app_metadata?.role === 'string' ? user.app_metadata.role : '';
  const email = typeof user.email === 'string' ? user.email.trim().toLowerCase() : '';
  return role === 'admin' || ADMIN_ALLOWLIST_EMAILS.has(email);
}

/**
 * Authenticates admin via Supabase Auth
 */
export async function signInAdmin(email: string, password: string): Promise<{ user: User | null; session: Session | null; error: Error | null }> {
  if (isBlocked) return { user: null, session: null, error: new Error(PRODUCTION_DB_BLOCKED_MESSAGE) };
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) return { user: null, session: null, error: new Error(error.message) };
    if (!isAdminUser(data.user)) {
      await supabase.auth.signOut();
      return {
        user: null,
        session: null,
        error: new Error('Acceso denegado: cuenta sin permisos de administrador.'),
      };
    }
    return { user: data.user, session: data.session, error: null };
  } catch (err: any) {
    return { user: null, session: null, error: err instanceof Error ? err : new Error(String(err)) };
  }
}

/**
 * Signs out current admin
 */
export async function signOutAdmin(): Promise<{ error: Error | null }> {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) return { error: new Error(error.message) };
    return { error: null };
  } catch (err: any) {
    return { error: err instanceof Error ? err : new Error(String(err)) };
  }
}

/**
 * Retrieves current admin session
 */
export async function getAdminSession(): Promise<{ session: Session | null; user: User | null }> {
  const { data } = await supabase.auth.getSession();
  return { session: data.session, user: data.session?.user || null };
}

/**
 * Fetches all quotes for CRM with optional filters
 */
export async function fetchQuoteRequests(options?: {
  status?: string;
  search?: string;
}): Promise<{ data: QuoteRequestRecord[]; error: Error | null }> {
  try {
    let query = supabase
      .from('quote_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (options?.status && options.status !== 'all') {
      query = query.eq('status', options.status);
    }

    if (options?.search && options.search.trim() !== '') {
      // PostgREST .or() parses commas and parentheses as delimiter syntax.
      // Strip control chars and punctuation that could break parsing or inject clauses.
      const safeSearch = options.search
        .replace(/[,\(\)"';\\%_]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (safeSearch.length > 0) {
        const term = `%${safeSearch}%`;
        query = query.or(`name.ilike.${term},phone.ilike.${term},email.ilike.${term},location.ilike.${term},service.ilike.${term}`);
      }
    }

    const { data, error } = await query;
    if (error) {
      console.error('[Supabase Fetch Error]:', error);
      return { data: [], error: new Error(error.message) };
    }

    return { data: (data as QuoteRequestRecord[]) || [], error: null };
  } catch (err: any) {
    return { data: [], error: err instanceof Error ? err : new Error(String(err)) };
  }
}

/**
 * Updates a quote request status & internal notes
 */
export async function updateQuoteStatus(
  id: string,
  status: QuoteStatus,
  internalNotes?: string
): Promise<{ error: Error | null }> {
  try {
    const updates: Partial<QuoteRequestRecord> = { status };
    if (status === 'contacted') {
      updates.last_contacted_at = new Date().toISOString();
    }
    if (internalNotes !== undefined) {
      updates.internal_notes = internalNotes;
    }

    const { error } = await supabase
      .from('quote_requests')
      .update(updates)
      .eq('id', id);

    if (error) return { error: new Error(error.message) };
    return { error: null };
  } catch (err: any) {
    return { error: err instanceof Error ? err : new Error(String(err)) };
  }
}

/**
 * Updates full CRM details of a quote
 */
export async function updateQuoteDetails(
  id: string,
  updates: Partial<QuoteRequestRecord>
): Promise<{ error: Error | null }> {
  try {
    const { error } = await supabase
      .from('quote_requests')
      .update(updates)
      .eq('id', id);

    if (error) return { error: new Error(error.message) };
    return { error: null };
  } catch (err: any) {
    return { error: err instanceof Error ? err : new Error(String(err)) };
  }
}

/**
 * Deletes a quote request
 */
export async function deleteQuoteRequest(id: string): Promise<{ error: Error | null }> {
  try {
    const { error } = await supabase
      .from('quote_requests')
      .delete()
      .eq('id', id);

    if (error) return { error: new Error(error.message) };
    return { error: null };
  } catch (err: any) {
    return { error: err instanceof Error ? err : new Error(String(err)) };
  }
}

/**
 * Fetches notes for a specific quote request
 */
export async function fetchQuoteNotes(quoteId: string): Promise<{ data: QuoteNote[]; error: Error | null }> {
  try {
    const { data, error } = await supabase
      .from('quote_notes')
      .select('*')
      .eq('quote_id', quoteId)
      .order('created_at', { ascending: false });

    if (error) return { data: [], error: new Error(error.message) };
    return { data: (data as QuoteNote[]) || [], error: null };
  } catch (err: any) {
    return { data: [], error: err instanceof Error ? err : new Error(String(err)) };
  }
}

/**
 * Adds an internal note to a quote request
 */
export async function addQuoteNote(
  quoteId: string,
  content: string,
  authorEmail: string
): Promise<{ data: QuoteNote | null; error: Error | null }> {
  try {
    const cleanContent = (content || '').replace(/<[^>]*>/g, '').trim();
    if (!cleanContent) {
      return { data: null, error: new Error('La nota no puede estar vacía.') };
    }
    if (cleanContent.length > 3000) {
      return { data: null, error: new Error('La nota no puede exceder 3000 caracteres.') };
    }

    const { data, error } = await supabase
      .from('quote_notes')
      .insert([
        {
          quote_id: quoteId,
          content: cleanContent,
          author_email: (authorEmail || '').trim(),
        },
      ])
      .select()
      .single();

    if (error) return { data: null, error: new Error(error.message) };
    return { data: data as QuoteNote, error: null };
  } catch (err: any) {
    return { data: null, error: err instanceof Error ? err : new Error(String(err)) };
  }
}

/**
 * Computes live CRM statistics
 */
export async function fetchQuoteStats(): Promise<{ stats: QuoteStats; error: Error | null }> {
  const defaultStats: QuoteStats = {
    total_leads: 0,
    new_leads: 0,
    contacted_leads: 0,
    in_progress_leads: 0,
    quoted_leads: 0,
    won_leads: 0,
    lost_leads: 0,
    leads_last_30_days: 0,
    total_won_revenue: 0,
  };

  try {
    const { data, error } = await supabase
      .from('quote_requests')
      .select('status, budget_estimate, created_at');

    if (error) return { stats: defaultStats, error: new Error(error.message) };

    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const stats: QuoteStats = (data || []).reduce((acc, row) => {
      acc.total_leads += 1;
      if (row.status === 'new') acc.new_leads += 1;
      else if (row.status === 'contacted') acc.contacted_leads += 1;
      else if (row.status === 'in_progress') acc.in_progress_leads += 1;
      else if (row.status === 'quoted') acc.quoted_leads += 1;
      else if (row.status === 'won') {
        acc.won_leads += 1;
        if (row.budget_estimate) acc.total_won_revenue += Number(row.budget_estimate);
      } else if (row.status === 'lost') acc.lost_leads += 1;

      if (new Date(row.created_at) >= thirtyDaysAgo) {
        acc.leads_last_30_days += 1;
      }
      return acc;
    }, { ...defaultStats });

    return { stats, error: null };
  } catch (err: any) {
    return { stats: defaultStats, error: err instanceof Error ? err : new Error(String(err)) };
  }
}
