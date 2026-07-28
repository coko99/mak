-- Log aktivnosti zaposlenih u admin panelu
-- Pokreni u Supabase SQL Editor (jednom)

CREATE TABLE IF NOT EXISTS admin_activity_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_user_id UUID NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID,
  entity_label TEXT,
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS admin_activity_log_created_at_idx
  ON admin_activity_log(created_at DESC);

CREATE INDEX IF NOT EXISTS admin_activity_log_admin_user_id_idx
  ON admin_activity_log(admin_user_id);

ALTER TABLE admin_activity_log ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admin read activity log" ON admin_activity_log;
CREATE POLICY "Admin read activity log" ON admin_activity_log
  FOR SELECT USING (public.is_admin_user());

DROP POLICY IF EXISTS "Super admin manage activity log" ON admin_activity_log;
CREATE POLICY "Super admin manage activity log" ON admin_activity_log
  FOR ALL
  USING (public.is_super_admin())
  WITH CHECK (public.is_super_admin());
