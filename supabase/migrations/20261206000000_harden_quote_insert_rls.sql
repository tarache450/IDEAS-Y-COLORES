-- ==============================================================================
-- IDEAS & COLORES MULTI-SERVICIOS GUATEMALA
-- MIGRATION: 20261206000000_harden_quote_insert_rls.sql
-- PURPOSE: Prevent anonymous/public INSERTs from setting internal CRM fields
--          (status, priority, budget_estimate, internal_notes, assigned_to).
-- ==============================================================================

BEGIN;

DROP POLICY IF EXISTS "Public anon users can insert quote requests"
  ON public.quote_requests;

CREATE POLICY "Public anon users can insert quote requests"
  ON public.quote_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(trim(name)) >= 2
    AND char_length(trim(name)) <= 150
    AND char_length(trim(phone)) >= 6
    AND char_length(trim(phone)) <= 30
    AND status = 'new'
    AND priority = 'normal'
    AND budget_estimate IS NULL
    AND internal_notes IS NULL
    AND assigned_to IS NULL
    AND last_contacted_at IS NULL
  );

COMMIT;
