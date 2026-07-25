-- Script para popular categorias e produtos de beleza para testes

-- Inserindo Categorias
INSERT INTO categories (id, name, slug, sort_order, active) VALUES
('b27c3f81-2292-491c-b258-bb1c91109dc0', 'Skincare', 'skincare', 1, true),
('7076de50-6a56-4c75-9c8f-3dae4284cf65', 'Maquiagem', 'maquiagem', 2, true),
('d2bcbeea-de8d-4952-bda5-1c390500bfcc', 'Corpo e Banho', 'corpo-e-banho', 3, true)
ON CONFLICT (id) DO NOTHING;

-- Inserindo Produtos
INSERT INTO products (id, category_id, name, slug, description, sale_price, promotional_price, stock_quantity, featured, active) VALUES
-- Skincare
('f13cbb27-0cf1-4bed-aec9-e1af5a761cd3', 'b27c3f81-2292-491c-b258-bb1c91109dc0', 'Sérum Facial Vitamina C', 'serum-facial-vitamina-c', 'Enriquecido com antioxidantes, hidrata e ilumina a pele, reduzindo sinais de fadiga.', 129.90, 99.90, 50, true, true),
('cb8b4221-5a02-4fd9-b2dc-e3a54d5d4d3d', 'b27c3f81-2292-491c-b258-bb1c91109dc0', 'Creme Anti-Idade Noturno', 'creme-anti-idade-noturno', 'Nutrição profunda enquanto você dorme. Formulado com ácido hialurônico.', 189.90, null, 30, false, true),

-- Maquiagem
('ebd5ad46-5b62-4211-9a74-b90308e75ffc', '7076de50-6a56-4c75-9c8f-3dae4284cf65', 'Batom Matte Aveludado - Vermelho Clássico', 'batom-matte-aveludado-vermelho', 'Alta pigmentação e longa duração que não resseca os lábios.', 49.90, null, 100, true, true),
('e9d9e51e-e2bc-44f2-959c-70335e98eb79', '7076de50-6a56-4c75-9c8f-3dae4284cf65', 'Paleta de Sombras Nude Elegance', 'paleta-de-sombras-nude', '12 tons altamente pigmentados com acabamentos matte, cintilante e metálico.', 159.90, 139.90, 20, false, true),
('48ad2f91-22fb-4e1b-b463-ab8bc51b32b3', '7076de50-6a56-4c75-9c8f-3dae4284cf65', 'Base Líquida Alta Cobertura', 'base-liquida-alta-cobertura', 'Cobre imperfeições com acabamento natural. Textura leve e resistente à água.', 89.90, null, 40, true, true),

-- Corpo e Banho
('1eede28b-b6fb-408a-826d-478cbef25556', 'd2bcbeea-de8d-4952-bda5-1c390500bfcc', 'Loção Hidratante Corporal Karité', 'locao-hidratante-corporal', 'Hidratação intensa por 48h, ideal para peles secas e extra secas.', 65.90, 55.90, 80, true, true),
('c483a992-563b-45b6-bc2d-5bfa55bbdbbb', 'd2bcbeea-de8d-4952-bda5-1c390500bfcc', 'Óleo de Banho Amêndoas Doces', 'oleo-de-banho-amendoas', 'Toque acetinado no banho, limpa suavemente deixando a pele perfumada.', 75.90, null, 25, false, true)
ON CONFLICT (id) DO NOTHING;

-- Inserindo Imagens dos Produtos (Imagens ilustrativas do Unsplash)
INSERT INTO product_images (product_id, image_url, is_cover, display_order) VALUES
-- Sérum
('f13cbb27-0cf1-4bed-aec9-e1af5a761cd3', 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop', true, 1),
-- Creme Anti-Idade
('cb8b4221-5a02-4fd9-b2dc-e3a54d5d4d3d', 'https://images.unsplash.com/photo-1611077544949-c12e2f3869fc?q=80&w=800&auto=format&fit=crop', true, 1),
-- Batom Matte
('ebd5ad46-5b62-4211-9a74-b90308e75ffc', 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop', true, 1),
-- Paleta de Sombras
('e9d9e51e-e2bc-44f2-959c-70335e98eb79', 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop', true, 1),
-- Base Líquida
('48ad2f91-22fb-4e1b-b463-ab8bc51b32b3', 'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=800&auto=format&fit=crop', true, 1),
-- Loção Hidratante
('1eede28b-b6fb-408a-826d-478cbef25556', 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop', true, 1),
-- Óleo de Banho
('c483a992-563b-45b6-bc2d-5bfa55bbdbbb', 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop', true, 1);
