-- Adiciona as colunas de customização da vitrine (Hero Banner)
ALTER TABLE settings ADD COLUMN IF NOT EXISTS hero_title TEXT DEFAULT 'Sua beleza, na palma da mão.';
ALTER TABLE settings ADD COLUMN IF NOT EXISTS hero_subtitle TEXT DEFAULT 'Explore nossa seleção exclusiva de cuidados premium. O toque final que transforma o seu dia.';

-- Garante que o setup inicial tenha esses dados
UPDATE settings SET hero_title = 'Sua beleza, na palma da mão.', hero_subtitle = 'Explore nossa seleção exclusiva de cuidados premium. O toque final que transforma o seu dia.' WHERE hero_title IS NULL;
