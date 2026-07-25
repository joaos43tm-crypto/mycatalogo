-- 0006_admin_theme.sql
ALTER TABLE settings ADD COLUMN IF NOT EXISTS admin_theme VARCHAR(20) DEFAULT 'teal';
