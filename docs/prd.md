PRD (Product Requirements Document)

Nome do Projeto: (Definir posteriormente)

Versão: 1.0

Data: Julho/2026

Documento elaborado para: Desenvolvimento do sistema utilizando Antigravity, Next.js 16 e Supabase.

1. Introdução

Este documento especifica todos os requisitos funcionais, não funcionais, regras de negócio, arquitetura e comportamento esperado do sistema.

O objetivo deste documento é servir como fonte única de verdade durante todo o desenvolvimento, garantindo que todas as funcionalidades sejam implementadas de maneira consistente, escalável e preparada para evolução futura.

Este documento deverá ser utilizado como referência principal pelo Antigravity durante todo o processo de desenvolvimento.

1.1 Objetivo do Produto

Desenvolver uma plataforma SaaS para criação de catálogos digitais inteligentes destinados a pequenos comerciantes.

Na primeira versão, o sistema será utilizado por uma revendedora de cosméticos, porém toda a arquitetura deverá nascer preparada para atender diversas empresas futuramente.

O sistema permitirá que clientes visualizem produtos, montem carrinhos de compras e enviem seus pedidos diretamente para o WhatsApp da empresa, eliminando a necessidade de implantação de gateway de pagamento.

O objetivo principal é aumentar as vendas através da facilidade de navegação e da praticidade do contato direto com o vendedor.

1.2 Problema que o Produto Resolve

Hoje muitos pequenos comerciantes anunciam seus produtos exclusivamente pelo WhatsApp.

Os principais problemas encontrados são:

não existe catálogo organizado;
o cliente precisa perguntar preços individualmente;
produtos ficam perdidos em conversas;
o vendedor envia fotos repetidamente;
dificuldade para controlar estoque;
ausência de histórico de pedidos;
impossibilidade de medir interesse dos clientes;
divulgação limitada.

O sistema resolve esses problemas centralizando todas as informações em um catálogo moderno.

1.3 Objetivos do Sistema

O sistema deverá permitir que qualquer cliente possa:

visualizar produtos;
pesquisar produtos;
navegar por categorias;
visualizar promoções;
adicionar itens ao carrinho;
enviar pedidos para WhatsApp;
criar uma conta;
acompanhar pedidos realizados;
avaliar produtos comprados;
favoritar produtos;
solicitar produtos indisponíveis.

Já o administrador poderá:

cadastrar produtos;
controlar estoque;
visualizar estatísticas;
acompanhar clientes;
visualizar pedidos;
responder rapidamente aos clientes pelo WhatsApp.
1.4 Público-Alvo
Administrador

Pequenos comerciantes.

Exemplos:

revendedoras de cosméticos
lojas de roupas
perfumarias
lojas de acessórios
papelarias
lojas infantis
lojas de presentes

O sistema deverá ser suficientemente genérico para atender qualquer comércio baseado em catálogo.

Clientes

Consumidores finais.

Não será necessário conhecimento técnico.

Toda a experiência deverá ser simples e intuitiva.

1.5 Visão do Produto

O sistema não será um e-commerce tradicional.

Também não será apenas um catálogo.

O produto será um Catálogo Inteligente integrado ao WhatsApp.

O cliente poderá realizar praticamente todas as etapas da compra dentro do sistema:

descobrir produtos;
comparar preços;
montar carrinho;
consultar estoque;
favoritar itens;
visualizar avaliações;
solicitar encomendas.

A única etapa realizada fora do sistema será a negociação final, que ocorrerá diretamente pelo WhatsApp da empresa.

Essa abordagem reduz custos operacionais e elimina a necessidade de integração com meios de pagamento.

1.6 Diferenciais Competitivos

O sistema deverá possuir diversos diferenciais em relação aos catálogos tradicionais.

Catálogo Moderno

Layout semelhante aos grandes e-commerces.

Interface limpa.

Totalmente responsiva.

Integração com WhatsApp

Todo pedido deverá ser enviado diretamente para o WhatsApp da empresa.

Não haverá necessidade de API oficial.

Será utilizado o link oficial do WhatsApp.

Carrinho Inteligente

O cliente poderá:

adicionar produtos;
alterar quantidades;
remover itens;
visualizar subtotal;
visualizar total.
Produtos Compartilháveis

Cada produto possuirá uma URL própria.

Exemplo:

/catalogo/maria-cosmeticos/produto/base-matte-ruby

A empresa poderá compartilhar diretamente esse link.

Categorias Compartilháveis

Categorias também possuirão URLs individuais.

Exemplo:

/catalogo/maria-cosmeticos/categoria/perfumes
Lista de Desejos

Clientes poderão favoritar produtos.

Quando um produto:

entrar em promoção;
voltar ao estoque;

o cliente será notificado ao acessar o sistema.

Avaliações Reais

Somente clientes que realmente compraram o produto poderão avaliá-lo.

Cada compra libera apenas uma avaliação daquele produto.

Controle de Interesse

O sistema registrará:

visualizações;
favoritos;
compartilhamentos;
pedidos;
avaliações.

Esses indicadores ajudarão a empresa a entender o comportamento dos clientes.

1.7 Escopo da Primeira Versão (MVP)

O MVP deverá conter todas as funcionalidades necessárias para uso em produção.

Incluído
Cadastro de produtos
Cadastro de categorias
Upload de imagens
Controle de estoque
Carrinho
Pedidos
WhatsApp
Cadastro de clientes
Login
Recuperação de senha
Favoritos
Avaliações
Solicitação de encomendas
Dashboard administrativo
Estatísticas
Catálogo compartilhável
Multiempresa
Painel administrativo
Não Incluído

Nesta versão não serão implementados:

pagamento online;
integração com transportadoras;
emissão de nota fiscal;
sistema de chat interno;
programa de fidelidade;
cupons de desconto;
marketplace entre empresas;
aplicativo mobile nativo (Android/iOS);
notificações push.

Essas funcionalidades poderão ser consideradas em versões futuras.

1.8 Objetivos de Negócio

O sistema deverá:

aumentar as vendas;
reduzir tempo de atendimento;
facilitar divulgação dos produtos;
profissionalizar pequenos comerciantes;
centralizar informações;
aumentar conversão de pedidos;
reduzir perda de clientes.
1.9 Princípios do Produto

Durante todo o desenvolvimento deverão ser respeitados os seguintes princípios.

Simplicidade

Qualquer pessoa deverá conseguir utilizar o sistema sem treinamento.

Rapidez

Nenhuma funcionalidade deverá exigir muitos cliques.

O cliente deverá encontrar um produto em poucos segundos.

Mobile First

A maior parte dos acessos será realizada por smartphones.

Todo o projeto deverá ser desenvolvido priorizando dispositivos móveis.

Posteriormente será adaptado para tablets e desktops.

Performance

O catálogo deverá abrir rapidamente mesmo contendo centenas de produtos.

Imagens deverão ser otimizadas.

Paginação deverá ser utilizada sempre que necessário.

Escalabilidade

Embora inicialmente exista apenas uma empresa utilizando o sistema, toda a arquitetura deverá nascer preparada para milhares de empresas.

Nenhuma regra deverá assumir que existe apenas um administrador ou apenas um catálogo.

Segurança

Todos os dados deverão ser protegidos.

Cada empresa visualizará apenas seus próprios registros.

Clientes visualizarão apenas seus próprios dados.

As regras de segurança deverão ser implementadas utilizando Row Level Security (RLS) no Supabase.

Facilidade de Evolução

O código deverá seguir arquitetura modular.

Novas funcionalidades deverão ser adicionadas sem necessidade de reescrever módulos existentes.

1.10 Visão de Longo Prazo

Embora a primeira implantação seja destinada a uma única revendedora de cosméticos, o projeto deverá ser concebido como uma plataforma SaaS escalável.

No futuro, a mesma infraestrutura poderá atender diversos segmentos, como:

Cosméticos
Moda
Calçados
Papelarias
Presentes
Pet Shops
Lojas de Informática
Autopeças
Materiais de Construção
Farmácias
Floriculturas
Lojas de Doces
Artesanato
Joalherias
Revendedores Independentes

A arquitetura deverá permitir a expansão para novos módulos, incluindo pagamentos online, notificações automáticas, integrações com marketplaces e aplicativos móveis, sem necessidade de alterações estruturais significativas.

Resultado Esperado

Ao final da implementação, o sistema deverá oferecer uma experiência comparável à de um pequeno e-commerce moderno, preservando a simplicidade operacional que caracteriza as vendas realizadas via WhatsApp. O cliente navegará por um catálogo organizado, encontrará produtos com facilidade, montará seu carrinho e iniciará a negociação diretamente com a empresa. Enquanto isso, a administradora contará com um painel completo para gerenciar produtos, estoque, pedidos e indicadores de desempenho.

Esse equilíbrio entre simplicidade de uso, recursos de gestão e arquitetura escalável será o principal diferencial do produto e servirá como base para sua evolução como plataforma SaaS multiempresa.

Capítulo 2 — Arquitetura do Sistema
PRD — Capítulo 2
Arquitetura Técnica

Este capítulo define toda a arquitetura do sistema, tecnologias adotadas, organização do projeto, padrões de desenvolvimento, segurança, autenticação e princípios que deverão ser seguidos durante toda a implementação.

A arquitetura descrita neste documento é obrigatória e deverá ser seguida pelo Antigravity durante todo o desenvolvimento.

2.1 Arquitetura Geral

O sistema será desenvolvido utilizando arquitetura moderna baseada em componentes, Server Components do Next.js, Supabase como Backend as a Service (BaaS) e hospedagem na Vercel.

A arquitetura deverá ser dividida em quatro camadas principais:

Cliente (Browser)

↓

Next.js 16

↓

Supabase

↓

PostgreSQL

Cada camada possuirá responsabilidades bem definidas, evitando acoplamento e facilitando futuras manutenções.

2.2 Stack Tecnológica
Frontend
Next.js 16 (App Router)
React 19
TypeScript
Tailwind CSS
shadcn/ui
Lucide Icons
React Hook Form
Zod
TanStack Query (React Query)
Zustand (estado global)
Framer Motion
Backend

Todo o backend será centralizado no Supabase.

Utilizar:

PostgreSQL
Supabase Storage
Row Level Security (RLS)
Edge Functions (quando necessário)
Database Functions (RPC)
Triggers
Views

Não será utilizado backend próprio em Node.js.

Toda regra de negócio persistente deverá ficar no banco ou em Server Actions do Next.js.

Banco de Dados

PostgreSQL (Supabase)

Todos os relacionamentos deverão utilizar UUID como chave primária.

Nunca utilizar IDs incrementais.

Exemplo:

id UUID PRIMARY KEY DEFAULT gen_random_uuid()
Hospedagem

Frontend

Vercel

Banco

Supabase

Arquivos

Supabase Storage
2.3 Arquitetura SaaS Multiempresa

Desde a primeira versão, o sistema deverá ser multiempresa.

Toda empresa possuirá seu próprio ambiente lógico.

Não existirão bancos separados.

Todo isolamento será feito através de:

company_id

Todas as tabelas relacionadas ao negócio deverão possuir esta coluna.

Exemplo:

companies

↓

products

↓

categories

↓

customers

↓

orders

↓

reviews

Cada registro sempre pertencerá a uma empresa.

2.4 Isolamento de Dados

O isolamento entre empresas é um requisito obrigatório.

Uma empresa nunca poderá visualizar:

produtos de outra empresa;
clientes de outra empresa;
pedidos de outra empresa;
avaliações de outra empresa;
estatísticas de outra empresa.

Mesmo alterando requisições HTTP ou parâmetros manualmente, o acesso deverá ser bloqueado pelas políticas RLS do Supabase.

2.5 Estrutura de Pastas

A estrutura do projeto deverá seguir organização por domínio (feature-based), facilitando escalabilidade e manutenção.

src/

│
├── app/
│
├── components/
│
├── features/
│
│     ├── auth
│     ├── catalog
│     ├── cart
│     ├── customers
│     ├── products
│     ├── categories
│     ├── dashboard
│     ├── favorites
│     ├── reviews
│     ├── notifications
│     ├── orders
│     ├── companies
│     ├── settings
│     └── reports
│
├── hooks/
│
├── lib/
│
├── services/
│
├── types/
│
├── utils/
│
├── validations/
│
└── middleware.ts
2.6 Organização por Feature

Cada módulo deverá conter sua própria estrutura.

Exemplo:

products/

components/

hooks/

services/

actions/

schemas/

types/

utils/

Evitar componentes gigantes.

Cada componente deverá possuir responsabilidade única.

2.7 Padrão de Componentes

Todos os componentes deverão ser reutilizáveis.

Exemplos:

ProductCard

ProductGrid

CategoryCard

RatingStars

StockBadge

PriceTag

ImageGallery

FavoriteButton

ShareButton

CartDrawer

ProductCarousel

SearchBar

Nunca duplicar código.

2.8 Padrão de Código

Utilizar:

TypeScript Strict Mode

ESLint

Prettier

Importações absolutas

Componentes pequenos

Funções puras sempre que possível.

2.9 Server Components

Sempre priorizar Server Components.

Client Components apenas quando necessário.

Exemplos:

Server

listagem de produtos
categorias
dashboard
páginas públicas

Client

carrinho
favoritos
filtros
animações
modais
upload
2.10 Server Actions

Toda gravação deverá utilizar Server Actions.

Exemplo:

Cadastrar produto

Editar produto

Excluir produto

Cadastrar categoria

Cadastrar cliente

Criar pedido

Avaliar produto

Favoritar produto

Solicitar encomenda

2.11 React Query

React Query deverá ser utilizado apenas quando realmente necessário.

Exemplos:

Dashboard

Notificações

Favoritos

Pedidos recentes

Nunca utilizar para tudo.

2.12 Gerenciamento de Estado

Estado global:

Zustand

Utilizar apenas para:

Carrinho

Usuário

Empresa

Tema

Filtros persistentes

Evitar estados globais desnecessários.

2.13 Upload de Arquivos

Todas as imagens deverão ser armazenadas no Supabase Storage.

Pastas:

companies/

products/

banners/

avatars/

categories/

Nunca salvar imagens diretamente no banco.

2.14 Tratamento de Imagens

Toda imagem deverá possuir:

Compressão

Lazy Loading

Placeholder

Otimização

Conversão para WebP quando possível

2.15 Internacionalização

O sistema deverá nascer preparado para múltiplos idiomas.

Idioma padrão:

Português (Brasil)

Arquitetura preparada para:

Português

Inglês

Espanhol

Mesmo que inicialmente apenas português esteja ativo.

2.16 Segurança

A segurança será responsabilidade de várias camadas.

Banco

Row Level Security

Validações

Zod

Frontend

Sanitização

Backend

Server Actions

Senha

Hash utilizando bcrypt ou Argon2.

Nunca armazenar senha em texto.

2.17 Autenticação

Existirão dois tipos de autenticação.

Administrador

Supabase Auth

Login

E-mail

Senha

Cliente

Tabela própria.

Login utilizando:

Telefone

Senha

Recuperação:

CPF

Telefone

Nova senha

Não utilizar Supabase Auth para clientes.

Essa abordagem permite manter regras específicas do negócio.

2.18 Sessão do Cliente

Após login

Será criado token seguro.

Cookie HTTP Only.

Expiração configurável.

Nunca utilizar LocalStorage para autenticação.

2.19 Auditoria

Todas as operações importantes deverão registrar:

Quem fez

Quando fez

Empresa

IP (quando possível)

Exemplos

Cadastrar produto

Editar produto

Excluir produto

Alterar estoque

Cancelar pedido

2.20 Logs

Erros críticos deverão ser registrados.

Exemplo

Falha upload

Falha pedido

Erro banco

Erro autenticação

2.21 Performance

Utilizar:

ISR quando possível

Cache

Paginação

Busca indexada

Imagens otimizadas

Componentes Server

Streaming

Suspense

2.22 SEO

Cada produto deverá possuir:

Title

Description

Open Graph

Canonical

Slug amigável

Exemplo

/produto/base-matte-ruby-rose
2.23 URLs

Empresa

/maria-cosmeticos

Categoria

/maria-cosmeticos/categoria/perfumes

Produto

/maria-cosmeticos/produto/base-matte-ruby

Pedido

/minha-conta/pedidos

Favoritos

/minha-conta/favoritos
2.24 Sistema de Permissões

Administrador

Pode fazer tudo.

Cliente

Pode acessar apenas:

Perfil

Pedidos

Favoritos

Avaliações

Encomendas

Notificações

Visitante

Pode:

Visualizar catálogo

Pesquisar

Adicionar carrinho

Enviar pedido

Criar cadastro

2.25 Escalabilidade

Toda arquitetura deverá permitir crescimento sem necessidade de reestruturação.

Preparar para:

Milhares de empresas

Centenas de milhares de clientes

Milhões de produtos

Milhões de visualizações

2.26 Integrações Futuras

A arquitetura deverá facilitar futuras integrações com:

WhatsApp Business API

Mercado Pago

Pix

Stripe

Correios

Melhor Envio

Google Analytics

Meta Pixel

Google Login

Apple Login

Aplicativo Mobile

Essas integrações não serão implementadas na versão inicial, mas a arquitetura não deverá impedir sua adoção.

2.27 Padrões de Desenvolvimento

Todo o projeto deverá seguir alguns princípios fundamentais:

Clean Code: código legível, organizado e com nomes descritivos.
Single Responsibility Principle (SRP): cada componente, função ou serviço deve ter uma única responsabilidade.
Don't Repeat Yourself (DRY): evitar duplicação de lógica; reutilizar componentes, hooks e utilitários.
Keep It Simple (KISS): priorizar soluções simples e fáceis de manter.
Convention over Configuration: seguir as convenções do Next.js, React e Supabase sempre que possível.
Type Safety: utilizar TypeScript de forma rigorosa, evitando any e garantindo tipagem consistente em toda a aplicação.
Acessibilidade (WCAG): componentes compatíveis com navegação por teclado, leitores de tela e boas práticas de contraste.
Mobile First: todas as interfaces devem ser projetadas inicialmente para smartphones, expandindo depois para tablets e desktops.

Esses padrões são obrigatórios e deverão orientar toda a implementação para garantir um código consistente, escalável e de fácil manutenção.

Resultado Esperado

Ao final deste capítulo, a arquitetura do sistema estará claramente definida: uma aplicação SaaS multiempresa, construída com Next.js 16, Supabase e PostgreSQL, organizada por domínios (feature-based), protegida por Row Level Security, otimizada para desempenho e preparada para evolução futura. Essa base técnica garantirá que as próximas etapas do PRD possam detalhar o banco de dados, as regras de negócio e as funcionalidades sem necessidade de mudanças estruturais.

Capítulo 3 — Modelagem Completa do Banco de Dados
PRD — Capítulo 3
Modelagem do Banco de Dados
Objetivo

Este capítulo define toda a estrutura do banco de dados da aplicação.

O banco deverá ser desenvolvido utilizando PostgreSQL no Supabase.

Toda a modelagem deverá ser preparada para ambiente SaaS multiempresa, utilizando Row Level Security (RLS) e UUID como chave primária.

Todas as tabelas deverão possuir nomenclatura em inglês, utilizando snake_case.

3.1 Princípios da Modelagem

Toda a modelagem deverá seguir os seguintes princípios:

Utilizar UUID como chave primária.
Todas as tabelas de negócio deverão possuir company_id.
Todas as tabelas deverão possuir created_at.
Sempre que aplicável, incluir updated_at.
Utilizar deleted_at para exclusão lógica (soft delete) nas entidades principais.
Nunca excluir registros de forma física quando houver relacionamento com histórico.
Todas as tabelas deverão possuir índices para os campos mais consultados.
Todas as relações deverão utilizar chaves estrangeiras (Foreign Keys).
Criar triggers para atualizar automaticamente updated_at.
3.2 Diagrama Geral
companies
│
├── administrators
│
├── categories
│      └── products
│              ├── product_images
│              ├── reviews
│              ├── favorites
│              ├── product_views
│              ├── product_shares
│              ├── stock_requests
│              └── order_items
│
├── customers
│      ├── addresses
│      ├── favorites
│      ├── reviews
│      ├── notifications
│      ├── orders
│      └── stock_requests
│
└── settings
3.3 Tabela Companies

Representa cada empresa cadastrada no sistema.

companies

Campos

Campo	Tipo
id	UUID
name	VARCHAR(150)
slug	VARCHAR(150) UNIQUE
description	TEXT
whatsapp	VARCHAR(20)
instagram	VARCHAR(100)
facebook	VARCHAR(100)
email	VARCHAR(150)
logo_url	TEXT
banner_url	TEXT
primary_color	VARCHAR(20)
secondary_color	VARCHAR(20)
city	VARCHAR(80)
state	VARCHAR(2)
active	BOOLEAN
created_at	TIMESTAMP
updated_at	TIMESTAMP
3.4 Tabela Administrators

Administradores da empresa.

administrators
Campo	Tipo
id	UUID
company_id	UUID
name	VARCHAR
email	VARCHAR
role	VARCHAR
created_at	TIMESTAMP

A autenticação será realizada pelo Supabase Auth.

3.5 Tabela Customers

Clientes cadastrados.

customers
Campo	Tipo
id	UUID
company_id	UUID
name	VARCHAR(150)
cpf	VARCHAR(11)
phone	VARCHAR(20)
password_hash	TEXT
birth_date	DATE (opcional)
active	BOOLEAN
created_at	TIMESTAMP
updated_at	TIMESTAMP
Regras
CPF único dentro da empresa.
Telefone único dentro da empresa.
Senha criptografada.
Nunca armazenar senha em texto.
3.6 Tabela Customer Addresses

Um cliente poderá possuir vários endereços.

customer_addresses

Campos

id
company_id
customer_id
street
number
neighborhood
city
state
zip_code
complement
is_default

Embora o sistema não faça entrega na primeira versão, essa estrutura facilitará futuras evoluções.

3.7 Tabela Categories
categories

Campos

id
company_id
name
slug
image_url
sort_order
active
created_at

Relacionamento

Empresa

↓

Categorias

↓

Produtos

3.8 Tabela Products

Principal tabela do sistema.

products

Campos

Campo	Tipo
id	UUID
company_id	UUID
category_id	UUID
sku	VARCHAR
barcode	VARCHAR
name	VARCHAR
slug	VARCHAR
description	TEXT
brand	VARCHAR
cost_price	NUMERIC(10,2)
sale_price	NUMERIC(10,2)
promotional_price	NUMERIC(10,2)
stock_quantity	INTEGER
minimum_stock	INTEGER
active	BOOLEAN
featured	BOOLEAN
created_at	TIMESTAMP
updated_at	TIMESTAMP
Regras
O preço promocional deve ser menor que o preço de venda.
O estoque nunca poderá ser negativo.
O slug deverá ser único por empresa.
3.9 Tabela Product Images

Cada produto poderá possuir várias imagens.

product_images

Campos

id
company_id
product_id
image_url
display_order
is_cover
3.10 Tabela Favorites

Lista de desejos.

favorites

Campos

id
company_id
customer_id
product_id
created_at

Regra

Não permitir produto repetido para o mesmo cliente.

3.11 Tabela Orders

Pedidos.

orders

Campos

Campo	Tipo
id	UUID
company_id	UUID
customer_id	UUID (opcional)
order_number	VARCHAR
subtotal	NUMERIC
discount	NUMERIC
total	NUMERIC
status	VARCHAR
whatsapp_sent	BOOLEAN
created_at	TIMESTAMP

Status

draft

sent

confirmed

completed

cancelled

Mesmo que inicialmente o pedido seja finalizado via WhatsApp, ele será salvo no banco antes do redirecionamento.

3.12 Tabela Order Items
order_items

Campos

id
order_id
product_id
quantity
unit_price
total

Os valores devem ser copiados do produto no momento do pedido para preservar o histórico.

3.13 Tabela Reviews

Avaliações.

reviews

Campos

id
company_id
customer_id
order_id
product_id
rating
comment
approved
created_at
Regras

Somente clientes cadastrados.

Somente clientes que compraram.

Cada cliente poderá manter apenas uma avaliação ativa por produto.

O administrador poderá ocultar avaliações ofensivas sem excluí-las.

3.14 Tabela Stock Requests

Solicitações de encomenda.

stock_requests

Campos

id
company_id
customer_id
product_id
quantity
status
created_at

Status

pending

ordered

received

cancelled
3.15 Tabela Notifications
notifications

Campos

id
company_id
customer_id
title
message
type
read
created_at

Tipos

promotion

stock_return

system
3.16 Tabela Product Views

Controle de visualizações.

product_views

Campos

id
company_id
product_id
customer_id (nullable)
ip_address (opcional)
user_agent (opcional)
viewed_at
Observação

Para evitar crescimento excessivo, poderão ser implementadas políticas de agregação ou retenção de dados no futuro.

3.17 Tabela Product Shares
product_shares

Campos

id
company_id
product_id
customer_id
channel
created_at

Canal

whatsapp

facebook

instagram

copy_link
3.18 Tabela Settings

Configurações da empresa.

settings

Campos

id
company_id
company_name
whatsapp
email
theme
currency
maintenance_mode
3.19 Relacionamentos
Company

↓

Categories

↓

Products

↓

Images

↓

Order Items

↓

Orders

↓

Customers

↓

Reviews

↓

Favorites

↓

Notifications

↓

Stock Requests
3.20 Índices

Criar índices para:

Products

company_id

category_id

slug

active

Customers

company_id

phone

cpf

Orders

company_id

customer_id

status

created_at

Reviews

product_id

customer_id

Favorites

customer_id

product_id

Product Views

product_id

viewed_at
3.21 Constraints

O banco deverá implementar, no mínimo, as seguintes restrições:

CHECK (stock_quantity >= 0)
CHECK (sale_price >= 0)
CHECK (promotional_price >= 0)
CHECK (rating BETWEEN 1 AND 5)
UNIQUE (company_id, slug) para categorias e produtos.
UNIQUE (company_id, cpf) para clientes.
UNIQUE (company_id, phone) para clientes.
UNIQUE (customer_id, product_id) para favoritos.

Essas validações devem existir no banco de dados, independentemente das validações do frontend.

3.22 Triggers

Criar triggers para automatizar comportamentos recorrentes:

Atualizar updated_at automaticamente em tabelas que possuam esse campo.
Gerar slug quando não informado.
Criar order_number sequencial por empresa.
Registrar notificação quando um produto favoritado voltar ao estoque.
Registrar notificação quando um produto favoritado entrar em promoção.
Atualizar métricas agregadas (quando adotadas).
3.23 Políticas de Row Level Security (RLS)

Todas as tabelas de negócio deverão possuir RLS habilitado.

Princípios obrigatórios:

Administradores acessam apenas registros da sua company_id.
Clientes acessam apenas seus próprios registros e somente dentro da sua empresa.
Visitantes podem consultar apenas dados públicos (produtos, categorias e avaliações aprovadas da empresa acessada).
Nenhuma consulta poderá retornar registros de outra empresa.

A segurança deverá ser garantida pelo banco de dados, e não apenas pela aplicação.

3.24 Estratégia para Evolução do Banco

A modelagem foi projetada para suportar futuras funcionalidades sem necessidade de alterações estruturais significativas, como:

Cupons de desconto.
Programa de fidelidade.
Pagamentos online.
Múltiplos administradores com diferentes permissões.
Integrações com marketplaces.
Aplicativos móveis.
Notificações push.
Relatórios avançados.
Integrações com ERPs.

Sempre que possível, novas funcionalidades deverão reutilizar as entidades existentes em vez de criar estruturas paralelas.

Resultado Esperado

Ao final deste capítulo, o banco de dados estará completamente especificado para atender aos requisitos da plataforma. A modelagem garante isolamento entre empresas, integridade dos dados, segurança por meio de RLS e flexibilidade para futuras evoluções. Essa estrutura servirá de base para os próximos capítulos, que detalharão as regras de negócio e o comportamento funcional de cada módulo do sistema.

Capítulo 4 — Regras de Negócio
PRD — Capítulo 4
Regras de Negócio
Objetivo

Este capítulo define todas as regras de funcionamento do sistema.

Toda funcionalidade implementada deverá respeitar estas regras.

Caso exista conflito entre a implementação e este documento, este documento terá prioridade.

4.1 Regras Gerais do Sistema

O sistema foi projetado para funcionar como um Catálogo Inteligente integrado ao WhatsApp, e não como um e-commerce tradicional.

A compra será dividida em duas etapas:

O cliente monta seu pedido dentro do sistema.
A negociação (pagamento, entrega e confirmação) acontece diretamente pelo WhatsApp da empresa.

O sistema deverá registrar todos os pedidos antes do redirecionamento para o WhatsApp.

4.2 Empresas

Cada empresa representa um catálogo independente.

Regras
Cada empresa possui seus próprios produtos.
Cada empresa possui seus próprios clientes.
Cada empresa possui seus próprios pedidos.
Cada empresa possui suas próprias categorias.
Cada empresa possui suas próprias avaliações.
Cada empresa possui suas próprias estatísticas.

Nunca poderá existir compartilhamento de dados entre empresas.

4.3 Administradores

Cada empresa poderá possuir um ou mais administradores (a arquitetura já deve suportar isso, mesmo que inicialmente apenas um seja utilizado).

O administrador poderá:
cadastrar produtos;
editar produtos;
excluir (desativar) produtos;
cadastrar categorias;
controlar estoque;
visualizar pedidos;
visualizar clientes;
visualizar estatísticas;
visualizar avaliações;
responder avaliações (funcionalidade futura);
alterar configurações da empresa.
O administrador NÃO poderá:
visualizar dados de outra empresa;
alterar pedidos de outra empresa;
acessar clientes de outra empresa.
4.4 Clientes

O cliente poderá utilizar o catálogo sem possuir cadastro.

Entretanto, algumas funcionalidades exigirão autenticação.

Visitante

Pode:

navegar pelo catálogo;
pesquisar produtos;
visualizar categorias;
visualizar avaliações;
adicionar itens ao carrinho;
montar pedido;
enviar pedido pelo WhatsApp.
Cliente autenticado

Além das funções anteriores poderá:

favoritar produtos;
visualizar histórico de pedidos;
avaliar produtos comprados;
solicitar encomendas;
receber notificações;
editar seus dados.
4.5 Cadastro de Clientes

O cadastro será composto pelos seguintes campos obrigatórios:

Nome completo
CPF
Telefone
Senha
Confirmar senha
Regras
CPF obrigatório.
Telefone obrigatório.
CPF deve ser válido.
CPF único dentro da empresa.
Telefone único dentro da empresa.
Senha mínima de 8 caracteres.
Senha armazenada apenas como hash.
Validações

Caso CPF já exista:

Este CPF já está cadastrado.

Caso telefone exista:

Este telefone já está cadastrado.

4.6 Login

O login será realizado utilizando:

telefone;
senha.
Fluxo

Telefone

↓

Senha

↓

Autenticar

↓

Entrar no sistema

4.7 Recuperação de Senha

Não haverá envio de e-mail nem SMS.

Fluxo

Cliente informa:

CPF
Telefone
Nova senha
Confirmar senha

O sistema verifica:

O CPF existe?
O telefone pertence ao CPF informado?

Se SIM:

Atualiza a senha.

Se NÃO:

Exibe:

CPF não pertence ao telefone informado.

Regras

Não informar ao usuário qual dado está incorreto.

Sempre utilizar mensagens genéricas para evitar enumeração de usuários.

4.8 Produtos

Todo produto deverá pertencer obrigatoriamente a:

uma empresa;
uma categoria.
Informações obrigatórias
Nome
Categoria
Preço
Estoque
Informações opcionais
Marca
SKU
Código de barras
Descrição
Promoção
Peso
Estados

Ativo

Inativo

4.9 Estoque

Cada produto possuirá quantidade disponível.

Regras

Nunca permitir estoque negativo.

Quando estoque chegar em:

0

O sistema deverá:

indicar "Produto indisponível";
ocultar botão "Adicionar ao carrinho";
exibir botão "Solicitar encomenda".
Estoque baixo

Quando atingir o estoque mínimo:

Exibir alerta no painel administrativo.

4.10 Produtos em Promoção

O administrador poderá cadastrar:

Preço original

↓

Preço promocional

Regras

Preço promocional deverá ser menor que o preço normal.

O sistema exibirá:

Preço Original

Preço Promocional

Quando um produto entrar em promoção:

Clientes que o favoritaram deverão receber notificação.

4.11 Carrinho

O carrinho funcionará sem login.

O cliente poderá:

Adicionar produto

Alterar quantidade

Remover produto

Limpar carrinho

Regras

Não permitir quantidade superior ao estoque disponível.

O carrinho deverá ser persistido localmente (Local Storage) para visitantes e sincronizado com a conta após login, quando aplicável.

4.12 Pedidos

O pedido será criado antes da abertura do WhatsApp.

Fluxo

Cliente monta carrinho

↓

Finalizar pedido

↓

Pedido salvo

↓

Mensagem gerada

↓

WhatsApp aberto

↓

Cliente conversa com vendedor

Regras

Mesmo que o cliente feche o WhatsApp, o pedido permanecerá registrado.

4.13 Status do Pedido

Status disponíveis:

draft

sent

confirmed

completed

cancelled
Definições

Draft

Pedido iniciado.

Sent

Pedido enviado ao WhatsApp.

Confirmed

Administrador confirmou.

Completed

Venda concluída.

Cancelled

Pedido cancelado.

4.14 Mensagem para WhatsApp

O sistema deverá gerar automaticamente uma mensagem padronizada.

Exemplo:

Olá!

Gostaria de fazer um pedido.

Pedido Nº 000254

Produtos

• Base Matte (2)

• Perfume Luna (1)

Total aproximado: R$ 189,90

Quais são as formas de pagamento?

A mensagem deverá ser configurável pela administradora, permitindo personalizar saudação e texto final, mas mantendo automaticamente a lista de produtos e o total.

4.15 Favoritos

Clientes autenticados poderão favoritar produtos.

Regras

Cada produto poderá ser favoritado apenas uma vez pelo mesmo cliente.

Ao remover dos favoritos:

Excluir apenas o vínculo.

Nunca excluir o produto.

4.16 Lista de Desejos Inteligente

Quando ocorrer um dos eventos:

Produto voltou ao estoque

OU

Produto entrou em promoção

O sistema deverá criar automaticamente uma notificação.

Exemplo

"A Base Ruby Rose voltou ao estoque."

ou

"O Perfume Luna entrou em promoção."

As notificações permanecerão disponíveis até serem marcadas como lidas.

4.17 Avaliações

Somente clientes autenticados poderão avaliar produtos.

Além disso:

O cliente deverá ter comprado aquele produto.

Regras

Uma compra libera uma avaliação.

Caso o cliente compre novamente:

Poderá editar sua avaliação existente, mas continuará existindo apenas uma avaliação ativa por produto.

Conteúdo

Nota

1–5 estrelas

Comentário

Data

4.18 Exibição das Avaliações

Cada produto mostrará:

Média geral

Quantidade de avaliações

Distribuição por estrelas

Comentários mais recentes

Apenas avaliações aprovadas deverão ser exibidas publicamente.

4.19 Compartilhamento de Produtos

Cada produto possuirá URL própria.

Exemplo

/catalogo/maria/produto/base-ruby

O sistema deverá permitir:

copiar link;
compartilhar pelo WhatsApp;
compartilhar pelo Facebook;
compartilhar pelo Instagram (via compartilhamento do link).

Cada compartilhamento poderá ser registrado para fins estatísticos.

4.20 Compartilhamento de Categorias

Categorias também possuirão URL exclusiva.

Exemplo

/catalogo/maria/categoria/perfumes
4.21 Controle de Visualizações

Sempre que um produto for aberto:

Registrar visualização.

Registrar

Empresa

Produto

Cliente (quando logado)

Data

Evitar

Contabilizar dezenas de visualizações consecutivas do mesmo usuário em poucos segundos.

Poderá ser utilizada uma janela de deduplicação (ex.: uma visualização por produto a cada 30 minutos por visitante).

4.22 Solicitação de Encomenda

Quando o produto estiver indisponível.

Botão:

Solicitar Encomenda

Regras

Necessário login.

Cliente informa:

Quantidade desejada.

Sistema salva solicitação.

Administrador visualizará:

Produto

Quantidade

Cliente

Telefone

Data

Status

4.23 Dashboard Administrativo

O dashboard deverá apresentar indicadores úteis para tomada de decisão.

Cards
Produtos cadastrados
Produtos ativos
Produtos sem estoque
Produtos com estoque baixo
Clientes cadastrados
Pedidos
Encomendas pendentes
Avaliações pendentes de moderação
Rankings
Produtos mais vendidos
Produtos mais visualizados
Produtos mais compartilhados
Produtos mais favoritados
Categorias mais vendidas
Clientes que mais compram
4.24 Exclusão de Registros
Produtos

Nunca excluir fisicamente produtos com pedidos.

Desativar.

Categorias

Não permitir exclusão caso possuam produtos vinculados.

Clientes

Não excluir clientes com histórico de pedidos.

Marcar como inativo.

Pedidos

Nunca excluir.

Avaliações

Administrador poderá ocultar.

Nunca excluir fisicamente.

4.25 Notificações

As notificações serão geradas automaticamente para eventos relevantes.

Eventos da versão inicial:

Produto favoritado voltou ao estoque.
Produto favoritado entrou em promoção.
Atualizações futuras do sistema (quando necessário).

As notificações serão exibidas ao cliente após o login.

4.26 Auditoria

O sistema deverá registrar ações administrativas importantes.

Exemplos:

Produto criado.
Produto editado.
Produto desativado.
Categoria criada.
Estoque alterado.
Promoção criada.
Pedido confirmado.

Esses registros não serão visíveis ao cliente.

4.27 Regras de Consistência

O sistema deverá garantir:

Nunca vender quantidade superior ao estoque disponível.
Nunca permitir preço negativo.
Nunca permitir promoção maior que o preço normal.
Nunca permitir avaliação sem compra.
Nunca permitir favoritos duplicados.
Nunca permitir clientes duplicados (CPF ou telefone na mesma empresa).
Nunca permitir acesso a dados de outra empresa.
4.28 Tratamento de Erros

Mensagens devem ser claras e amigáveis.

Exemplos:

"Produto indisponível no momento."
"Estoque insuficiente para a quantidade informada."
"CPF não pertence ao telefone informado."
"Você precisa estar logado para realizar esta ação."
"Este produto só pode ser avaliado após a compra."

Evitar mensagens técnicas ou exposição de detalhes internos do sistema.

4.29 Preparação para Evolução

As regras de negócio foram definidas para suportar futuras funcionalidades, como:

pagamentos online;
programa de fidelidade;
cupons de desconto;
cashback;
integração com WhatsApp Business API;
notificações por WhatsApp;
aplicativo mobile;
múltiplos perfis administrativos.

Essas evoluções deverão reutilizar as estruturas existentes sempre que possível.

Resultado Esperado

Ao final deste capítulo, todas as regras de negócio do sistema estarão formalmente definidas. Isso garante que o comportamento da aplicação seja consistente em qualquer ambiente e serve como referência para implementação, testes e futuras evoluções. Com a arquitetura e o banco de dados já especificados nos capítulos anteriores, este conjunto de regras estabelece a base funcional que será utilizada na definição das telas, fluxos de usuário e experiência da aplicação nos próximos capítulos.
Capítulo 5 — Experiência do Usuário (UX), Interface (UI) e Especificação Completa das Telas
PRD — Capítulo 5
Experiência do Usuário (UX) e Interface (UI)
Objetivo

Este capítulo define toda a experiência visual do sistema, organização das telas, navegação, componentes, comportamento responsivo e fluxo de interação.

Importante

Este capítulo descreve estrutura, hierarquia, posicionamento dos elementos e experiência do usuário, e não a identidade visual final.

As cores, tipografia, estilo dos componentes e identidade visual serão definidos no Capítulo 6, utilizando como referência as imagens fornecidas pelo cliente.

5.1 Filosofia da Interface

O sistema deverá transmitir três sensações principais:

Simplicidade
Elegância
Rapidez

O usuário nunca deverá se sentir perdido.

Cada tela deverá possuir um objetivo claro.

O número de ações por tela deverá ser reduzido ao mínimo necessário.

5.2 Princípios de UX

Toda interface deverá seguir estes princípios.

Prioridade ao Mobile

A maioria dos acessos ocorrerá pelo celular.

Todo o projeto será desenvolvido em Mobile First.

Posteriormente adaptado para tablets e desktop.

Poucos Cliques

Nenhuma ação importante deverá exigir muitos passos.

Exemplo

Encontrar um produto:

Pesquisa

↓

Produto

↓

Adicionar ao carrinho

↓

Finalizar

No máximo quatro interações.

Feedback Imediato

Toda ação deverá responder imediatamente.

Exemplos

Produto favoritado

↓

Animação

Produto adicionado

↓

Mensagem

Pedido enviado

↓

Confirmação

Consistência

Botões iguais.

Cards iguais.

Ícones iguais.

Espaçamentos iguais.

Nunca alterar comportamento entre telas.

5.3 Estrutura Geral da Aplicação

A aplicação será dividida em duas áreas.

Área Pública

↓

Catálogo

Produtos

Categorias

Pesquisa

Carrinho

Login

Cadastro

↓

Área Administrativa

Dashboard

Produtos

Pedidos

Clientes

Relatórios

Configurações
5.4 Navegação Pública

Fluxo principal.

Home

↓

Categorias

↓

Produto

↓

Carrinho

↓

Pedido

↓

WhatsApp

Fluxo secundário.

Home

↓

Produto

↓

Favoritar

↓

Login

↓

Favorito salvo
5.5 Cabeçalho (Header)

Todas as páginas públicas possuirão o mesmo cabeçalho.

Elementos

Logo

↓

Campo de pesquisa

↓

Carrinho

↓

Login

↓

Menu

No desktop

Categorias poderão aparecer diretamente no menu.

No mobile

Menu tipo Drawer.

5.6 Rodapé

Elementos

Logo

Descrição

Telefone

WhatsApp

Instagram

Facebook

Horário de atendimento

Links úteis

Política de privacidade

Termos de uso

5.7 Página Inicial

Objetivo

Apresentar rapidamente os produtos da empresa.

Ordem dos blocos
1 Banner Principal

Imagem grande.

Botão

Ver produtos.

2 Categorias

Cards horizontais.

Exemplo

Perfumes

↓

Maquiagem

↓

Shampoo

↓

Infantil

↓

Masculino

3 Produtos em Destaque

Grid.

4 Promoções

Produtos com desconto.

5 Mais Vendidos

Ranking.

6 Mais Avaliados

Ranking.

7 Produtos Recentes

Últimos cadastrados.

8 Rodapé
5.8 Página de Categoria

Exemplo

/catalogo/perfumes

Elementos

Nome

Quantidade de produtos

Ordenação

Filtros

Grid

Paginação

5.9 Página de Produto

Essa será a tela mais importante do sistema.

Estrutura

Fotos

↓

Informações

↓

Preço

↓

Botões

↓

Descrição

↓

Avaliações

↓

Produtos relacionados
Galeria

Imagem principal.

Miniaturas.

Zoom.

Troca por clique.

Informações

Nome

Marca

Categoria

SKU

Disponibilidade

Preço

Preço atual.

Preço promocional.

Desconto.

Parcelamento (futuro).

Botões

Adicionar ao carrinho

Comprar agora

Favoritar

Compartilhar

Solicitar encomenda

(apenas sem estoque)

Avaliações

Média.

Estrelas.

Comentários.

Botão

Avaliar.

Produtos Relacionados

Carrossel.

5.10 Pesquisa

Campo sempre disponível.

Busca em tempo real.

Pesquisar por

Nome

Marca

Categoria

SKU

5.11 Carrinho

Estrutura

Produto

Imagem

Nome

Quantidade

Preço

Subtotal

Total

Botões

Continuar comprando

Finalizar pedido

5.12 Finalização

Resumo

Itens

Total

Botão

Enviar pedido via WhatsApp

Após clicar

Salvar pedido

↓

Abrir WhatsApp

5.13 Login

Tela simples.

Campos

Telefone

Senha

Botões

Entrar

Cadastrar

Esqueci minha senha

5.14 Cadastro

Campos

Nome

CPF

Telefone

Senha

Confirmar senha

Checkbox

Aceito os termos.

Botão

Criar conta.

5.15 Recuperação de Senha

Campos

CPF

Telefone

Nova senha

Confirmar senha

Botão

Alterar senha.

5.16 Minha Conta

Menu lateral.

Pedidos

Favoritos

Avaliações

Notificações

Meus Dados

Alterar senha

5.17 Meus Pedidos

Lista

Número

Data

Valor

Status

Botão

Visualizar

5.18 Favoritos

Grid igual ao catálogo.

Botão

Adicionar ao carrinho.

5.19 Notificações

Lista cronológica.

Tipos

Promoção

Reposição

Sistema

Cada notificação poderá ser marcada como lida.

5.20 Painel Administrativo

Menu lateral.

Dashboard

Produtos

Categorias

Clientes

Pedidos

Encomendas

Avaliações

Relatórios

Configurações

5.21 Dashboard

Cards superiores

Produtos

Clientes

Pedidos

Estoque

Gráficos

Pedidos

Visualizações

Produtos mais vendidos

Categorias

Rankings

Mais vistos

Mais compartilhados

Mais vendidos

Mais favoritados

Mais avaliados

Alertas

Produtos acabando.

Encomendas.

Avaliações pendentes.

5.22 Produtos

Tabela.

Pesquisa.

Filtros.

Botão

Novo Produto.

Cada linha

Imagem

Nome

Categoria

Preço

Estoque

Status

Ações

Editar

Duplicar

Desativar

5.23 Cadastro de Produto

Organização em abas.

Aba 1

Informações

Aba 2

Imagens

Aba 3

Preço

Aba 4

Estoque

Aba 5

SEO

Slug

Meta Description

Meta Title

5.24 Categorias

Tabela simples.

Nome

Quantidade produtos

Status

Editar

Excluir

5.25 Pedidos

Tabela.

Número

Cliente

Valor

Status

WhatsApp

Data

Filtro

Período

Status

Cliente

5.26 Clientes

Tabela.

Nome

Telefone

Pedidos

Última compra

Valor gasto

5.27 Encomendas

Lista

Produto

Cliente

Quantidade

Status

Data

5.28 Avaliações

Lista

Produto

Cliente

Nota

Comentário

Status

Aprovar

Ocultar

5.29 Relatórios

Pedidos

Clientes

Produtos

Categorias

Avaliações

Exportação futura.

5.30 Configurações

Empresa

Logo

Banner

WhatsApp

Instagram

Facebook

Tema

Cores

Informações

5.31 Estados da Interface

Toda tela deverá possuir.

Estado vazio.

Exemplo

"Nenhum produto encontrado."

Estado carregando.

Skeleton.

Nunca spinner.

Estado erro.

Mensagem amigável.

Botão

Tentar novamente.

5.32 Componentes Reutilizáveis

Os seguintes componentes deverão ser utilizados em toda a aplicação para garantir consistência visual e facilitar manutenção:

Componentes básicos
Button
Input
Textarea
Select
Checkbox
Radio
Switch
Badge
Tooltip
Modal
Drawer
Dropdown
Popover
Tabs
Accordion
Componentes de negócio
ProductCard
ProductGrid
ProductCarousel
ProductImageGallery
ProductPrice
ProductBadge
CategoryCard
FavoriteButton
ShareButton
AddToCartButton
QuantitySelector
StockIndicator
RatingStars
ReviewCard
NotificationCard
OrderStatusBadge
DashboardCard
EmptyState
SkeletonCard
SearchBar
FilterSidebar
Pagination

Todos os componentes deverão ser reutilizáveis, desacoplados e documentados.

5.33 Responsividade

A aplicação deverá funcionar perfeitamente nos seguintes pontos de quebra:

Dispositivo	Largura
Mobile	até 767px
Tablet	768px–1023px
Desktop	1024px–1439px
Wide	1440px+
Mobile
Menu em Drawer.
Carrinho em Drawer.
Uma coluna para listagem de produtos.
Botões de largura total.
Tablet
Grid com duas colunas.
Menu parcialmente expandido.
Desktop
Grid com quatro ou mais colunas.
Menu lateral na área administrativa.
Cabeçalho completo com pesquisa visível.
5.34 Acessibilidade

A interface deverá seguir boas práticas de acessibilidade (WCAG 2.1 AA):

Navegação completa por teclado.
Contraste adequado entre texto e fundo.
Estados de foco visíveis.
Labels associados a todos os campos.
Textos alternativos (alt) em imagens.
Compatibilidade com leitores de tela.
Feedback visual e textual para ações importantes.
5.35 Microinterações

A interface deverá transmitir sensação de fluidez através de pequenas animações:

Hover suave em cards e botões.
Transição ao favoritar um produto.
Feedback ao adicionar item ao carrinho.
Skeleton durante carregamentos.
Fade entre mudanças de estado.
Drawer e modais com animações discretas.

As animações devem melhorar a experiência sem comprometer a performance.

5.36 Fluxo Principal da Experiência do Cliente
Acessa o catálogo

↓

Pesquisa ou navega por categorias

↓

Visualiza um produto

↓

Adiciona ao carrinho

↓

Continua comprando (opcional)

↓

Finaliza o pedido

↓

Pedido é salvo no sistema

↓

WhatsApp da empresa é aberto com a mensagem pronta

↓

Cliente negocia pagamento e entrega diretamente com a empresa

Esse fluxo representa a jornada principal do sistema e deverá ser a experiência mais rápida e intuitiva da aplicação.

Resultado Esperado

Ao final deste capítulo, toda a experiência de navegação da plataforma estará definida, incluindo a estrutura de todas as telas públicas e administrativas, seus componentes, estados de interface, responsividade e fluxo de uso. A partir desse ponto, o projeto possui uma especificação funcional suficiente para iniciar o desenvolvimento das interfaces. No próximo capítulo será definida a identidade visual completa (cores, tipografia, espaçamentos, ícones, estilo dos componentes e linguagem visual), utilizando como referência as imagens que você fornecer.
Capítulo 6 — Design System, Identidade Visual e Diretrizes de Interface
PRD — Capítulo 6
Design System
Objetivo

Este capítulo define toda a identidade visual do sistema.

O objetivo é garantir que todas as telas possuam uma aparência moderna, elegante, consistente e profissional.

Importante

As imagens que serão fornecidas pelo cliente terão prioridade absoluta.

Este capítulo define a estrutura do Design System, enquanto as imagens definirão a identidade visual final.

O Antigravity deverá utilizar as imagens como principal referência visual.

6.1 Filosofia do Design

A aplicação deverá transmitir as seguintes sensações:

Elegância
Delicadeza
Modernidade
Organização
Confiança
Leveza

A interface deverá lembrar grandes e-commerces modernos, porém adaptada para um catálogo de cosméticos.

A prioridade será uma navegação extremamente simples.

6.2 Referência Visual

Quando forem anexadas imagens de referência, o Antigravity deverá reproduzir:

paleta de cores;
estilo dos botões;
tipografia;
cards;
espaçamentos;
sombras;
bordas;
estilo dos ícones;
tamanho dos componentes;
cabeçalho;
rodapé;
banners;
organização das páginas.

Caso exista conflito entre este documento e as imagens, as imagens prevalecem apenas na identidade visual, nunca nas regras de negócio.

6.3 Linguagem Visual

O sistema deverá transmitir aparência premium.

Evitar:

excesso de cores;
excesso de bordas;
excesso de sombras;
excesso de animações;
excesso de informações.

Sempre priorizar espaços em branco.

6.4 Estilo Geral

Interface limpa.

Pouco texto.

Muitas imagens.

Cards grandes.

Fotos em destaque.

Botões chamativos.

6.5 Paleta de Cores
Importante

As cores abaixo são apenas padrão inicial.

As imagens poderão substituir completamente esta paleta.

Cor Primária

Responsável pelos:

botões principais;
links;
destaques;
foco.
Cor Secundária

Utilizada em:

detalhes;
títulos;
menus.
Cor de Sucesso

Produtos disponíveis.

Mensagens positivas.

Cor de Atenção

Estoque baixo.

Promoções.

Avisos.

Cor de Erro

Validações.

Falhas.

Exclusões.

Cor Neutra

Fundos.

Cards.

Separadores.

6.6 Tema Claro

A primeira versão será exclusivamente em tema claro.

Todo o sistema deverá ser pensado para facilitar futura implementação do Dark Mode.

Não utilizar cores fixas nos componentes.

Sempre utilizar tokens.

6.7 Design Tokens

Todas as cores deverão ser centralizadas.

Exemplo

Primary

Primary Hover

Secondary

Background

Card

Border

Success

Warning

Danger

Text Primary

Text Secondary

Text Muted

Nunca utilizar hexadecimal diretamente dentro dos componentes.

6.8 Tipografia

A fonte deverá transmitir elegância.

Preferencialmente utilizar:

Geist
Inter

Caso as imagens indiquem outra tipografia, seguir as imagens.

Hierarquia

Título principal

↓

Título secundário

↓

Subtítulo

↓

Texto

↓

Legenda

↓

Texto auxiliar

Nunca utilizar muitos tamanhos diferentes.

6.9 Espaçamento

Todo o sistema deverá seguir escala consistente.

Exemplo

4

8

12

16

24

32

48

64

Nunca utilizar valores aleatórios.

6.10 Bordas

Os componentes deverão possuir bordas suaves.

Nunca utilizar cantos totalmente quadrados.

6.11 Sombras

Sombras leves.

Objetivo:

Criar profundidade.

Nunca exagerar.

6.12 Botões

Tipos

Primário

Secundário

Outline

Ghost

Danger

Link

Estados

Normal

Hover

Focus

Loading

Disabled

Botão principal

Maior destaque visual.

6.13 Inputs

Campos modernos.

Ícones internos quando necessário.

Estados

Normal

Hover

Focus

Erro

Desabilitado

6.14 Cards

O sistema utilizará cards em praticamente todas as telas.

Produtos

Categorias

Dashboard

Pedidos

Clientes

Notificações

Avaliações

Todos deverão possuir identidade visual semelhante.

6.15 Cards de Produto

Cada card deverá conter.

Imagem.

Nome.

Preço.

Promoção.

Avaliação.

Botão Favorito.

Botão Carrinho.

Estoque.

Nunca esconder informações importantes.

6.16 Galeria de Imagens

Imagem principal grande.

Miniaturas abaixo.

Zoom.

Transição suave.

6.17 Ícones

Utilizar Lucide Icons.

Nunca misturar bibliotecas.

6.18 Badges

Utilizar badges para.

Promoção

Novo

Sem estoque

Últimas unidades

Mais vendido

6.19 Tabelas

Apenas área administrativa.

Visual moderno.

Linhas espaçadas.

Cabeçalho destacado.

Hover.

Paginação.

6.20 Dashboard

Cards grandes.

Gráficos.

Rankings.

Alertas.

Tudo organizado em blocos.

6.21 Skeleton Loading

Toda listagem deverá possuir Skeleton.

Nunca utilizar spinner em tela inteira.

6.22 Estados Vazios

Toda tela deverá possuir ilustração simples ou ícone representativo.

Exemplo

"Nenhum pedido encontrado."

6.23 Toasts

Mensagens rápidas.

Sucesso.

Erro.

Aviso.

Informação.

Posição

Canto superior direito (desktop).

Parte inferior (mobile).

6.24 Modais

Utilizar para.

Excluir.

Confirmar.

Visualizar.

Nunca utilizar para formulários grandes.

6.25 Drawer

Mobile.

Carrinho.

Menu.

Filtros.

Notificações.

6.26 Paginação

Paginação tradicional.

Ou

Load More.

Evitar Scroll infinito na primeira versão.

6.27 Pesquisa

Sempre visível.

Desktop.

Header.

Mobile.

Ícone expansível.

6.28 Animações

Utilizar Framer Motion.

Animações discretas.

Hover.

Fade.

Slide.

Scale.

Nunca exagerar.

6.29 Responsividade

Desktop

Grid 4 ou mais colunas.

Tablet

2 ou 3.

Mobile

1 coluna.

6.30 Imagens

Fotos deverão ocupar papel central.

Sempre utilizar alta qualidade.

Placeholder durante carregamento.

Lazy Loading.

6.31 Página do Produto

A página de produto deve ser a mais rica visualmente da aplicação.

Ela deverá conter:

galeria de imagens em destaque;
preço com alta hierarquia visual;
avaliação em estrelas;
status do estoque;
quantidade;
botões de ação destacados;
descrição organizada;
avaliações;
produtos relacionados.

O objetivo é incentivar a conversão para o pedido via WhatsApp.

6.32 Área Administrativa

Visual mais sóbrio.

Mais foco em produtividade.

Menus simples.

Poucas cores.

Muitas tabelas.

Poucas imagens.

6.33 Microinterações

A experiência deverá ser enriquecida com pequenas animações:

Favoritar produto.
Adicionar ao carrinho.
Abrir drawer.
Alterar quantidade.
Trocar imagem.
Passar o mouse sobre cards.
Confirmar ações.

As animações devem reforçar a sensação de qualidade sem comprometer a performance.

6.34 Consistência Visual

Todo o sistema deverá reutilizar os mesmos padrões.

Não criar novos estilos para resolver problemas pontuais.

Todo novo componente deverá seguir o Design System existente.

6.35 Diretrizes para o Antigravity

Durante a implementação, o Antigravity deverá obedecer às seguintes regras de design:

Utilizar exclusivamente os componentes do Design System.
Evitar criar estilos inline.
Centralizar todas as cores em tokens.
Reutilizar componentes existentes antes de criar novos.
Seguir rigorosamente a hierarquia tipográfica.
Garantir consistência entre área pública e administrativa.
Priorizar desempenho, evitando efeitos visuais pesados.
Manter compatibilidade com futuras customizações por empresa (cores, logotipo e banner).
6.36 Branding por Empresa (Multiempresa)

Como o sistema será um SaaS, cada empresa poderá personalizar sua identidade visual sem alterar a estrutura da aplicação.

Cada empresa poderá configurar:

Nome da empresa.
Logotipo.
Banner principal.
Cor primária.
Cor secundária.
Ícone (favicon).
Imagem de compartilhamento (Open Graph).

Essas configurações deverão ser aplicadas automaticamente em:

Página inicial.
Cabeçalho.
Rodapé.
Botões principais.
Meta tags.
Compartilhamento de links.
Página de login da empresa.

A estrutura do Design System deverá utilizar tokens de tema, permitindo que essas personalizações sejam aplicadas sem modificar componentes individuais.

6.37 Experiência Inspirada em Grandes E-commerces

Embora o sistema tenha como foco o envio de pedidos via WhatsApp, sua experiência deverá se aproximar de plataformas consolidadas como Amazon, Mercado Livre, Magalu e Sephora em aspectos como:

Navegação intuitiva.
Busca rápida.
Hierarquia clara das informações.
Fotos de alta qualidade.
Processo de compra simplificado.
Feedback imediato para ações do usuário.

O objetivo não é copiar essas plataformas, mas oferecer ao cliente uma experiência familiar e confiável.

Resultado Esperado

Ao final deste capítulo, a identidade visual e o Design System estarão completamente definidos. A aplicação contará com padrões consistentes para cores, tipografia, componentes, espaçamentos, animações e responsividade, além de estar preparada para receber a identidade visual específica de cada empresa e as referências visuais fornecidas pelo cliente. Com isso, os próximos capítulos poderão focar na implementação técnica e nos fluxos detalhados do sistema mantendo uma experiência de uso uniforme e profissional.
Capítulo 7 — Fluxos de Usuário e Jornadas do Sistema
PRD — Capítulo 7
Fluxos de Usuário
Objetivo

Este capítulo descreve todos os fluxos funcionais da aplicação.

Enquanto os capítulos anteriores definiram a arquitetura, banco de dados, regras de negócio e interface, este capítulo mostra como o usuário percorre o sistema, desde o primeiro acesso até a conclusão de uma compra.

Todos os fluxos aqui descritos deverão ser respeitados durante a implementação.

7.1 Tipos de Usuários

Existem três perfis principais no sistema.

Visitante

↓

Cliente

↓

Administrador

Cada perfil possui permissões diferentes.

7.2 Jornada do Visitante

O visitante poderá utilizar praticamente todo o catálogo sem criar uma conta.

Fluxo:

Acessa o catálogo

↓

Visualiza produtos

↓

Pesquisa produtos

↓

Filtra categorias

↓

Visualiza detalhes

↓

Adiciona ao carrinho

↓

Finaliza pedido

↓

WhatsApp
Observação

O sistema deverá incentivar o cadastro, mas nunca obrigá-lo apenas para realizar um pedido.

Isso reduz atritos e aumenta a conversão.

7.3 Jornada do Cliente

Depois de criar uma conta.

Fluxo

Login

↓

Minha Conta

↓

Pedidos

↓

Favoritos

↓

Avaliações

↓

Notificações

O cliente terá acesso a recursos exclusivos.

7.4 Jornada do Administrador

Fluxo

Login

↓

Dashboard

↓

Produtos

↓

Pedidos

↓

Clientes

↓

Relatórios

Todo gerenciamento ocorrerá na área administrativa.

7.5 Fluxo de Cadastro
Cadastrar

↓

Nome

↓

CPF

↓

Telefone

↓

Senha

↓

Confirmar Senha

↓

Criar Conta

↓

Login Automático

↓

Minha Conta
Validações

CPF obrigatório.

Telefone obrigatório.

Senha obrigatória.

CPF válido.

Telefone único.

CPF único.

7.6 Fluxo de Login
Telefone

↓

Senha

↓

Autenticar

↓

Entrar

Caso a autenticação falhe.

Mostrar

Telefone ou senha inválidos.

Nunca informar qual campo está incorreto.

7.7 Recuperação de Senha

Fluxo

Esqueci minha senha

↓

CPF

↓

Telefone

↓

Nova senha

↓

Confirmar senha

↓

Atualizar

↓

Login

Se CPF não pertencer ao telefone.

Mostrar

Os dados informados não conferem.

7.8 Navegação pelo Catálogo

Fluxo

Página Inicial

↓

Categorias

↓

Produto

↓

Carrinho

Ou

Pesquisa

↓

Produto

↓

Carrinho
7.9 Pesquisa

Cliente digita

↓

Busca em tempo real

↓

Lista atualizada

↓

Seleciona produto

↓

Página do produto

7.10 Página do Produto

Fluxo

Produto

↓

Fotos

↓

Descrição

↓

Preço

↓

Estoque

↓

Adicionar Carrinho

Ou

Produto

↓

Favoritar

Ou

Produto

↓

Compartilhar
7.11 Adicionar ao Carrinho

Fluxo

Produto

↓

Selecionar quantidade

↓

Adicionar

↓

Carrinho atualizado

Feedback

Toast.

Animação.

Atualização do contador.

7.12 Alteração do Carrinho

Fluxo

Carrinho

↓

Alterar quantidade

↓

Recalcular total

↓

Atualizar interface
7.13 Remoção do Carrinho
Carrinho

↓

Remover

↓

Atualizar total
7.14 Finalização do Pedido

Fluxo principal do sistema.

Carrinho

↓

Resumo

↓

Finalizar

↓

Salvar Pedido

↓

Gerar mensagem

↓

Abrir WhatsApp

↓

Cliente conversa com vendedor
7.15 Fluxo Interno da Finalização

O sistema executará automaticamente.

Criar Pedido

↓

Criar Itens

↓

Atualizar Estatísticas

↓

Gerar Texto

↓

Abrir WhatsApp

Caso alguma etapa falhe.

O WhatsApp não deverá abrir.

7.16 Fluxo do Administrador após Pedido
Pedido Recebido

↓

Dashboard

↓

Pedidos

↓

Confirmar

↓

Separar Produtos

↓

Entregar

↓

Finalizar
7.17 Fluxo de Favoritos
Produto

↓

Favoritar

↓

Lista de Desejos

Remover

↓

Favoritos

↓

Excluir vínculo

7.18 Fluxo de Notificações

Produto volta ao estoque.

↓

Sistema identifica favoritos.

↓

Cria notificações.

↓

Cliente faz login.

↓

Visualiza aviso.

Mesmo fluxo para promoções.

7.19 Fluxo de Avaliação

Fluxo

Cliente

↓

Histórico

↓

Produto Comprado

↓

Avaliar

↓

Enviar

↓

Administrador Aprova

↓

Avaliação Pública
Regras

Somente clientes autenticados.

Somente clientes compradores.

7.20 Fluxo de Encomenda

Produto sem estoque.

↓

Solicitar Encomenda.

↓

Login (caso necessário).

↓

Quantidade.

↓

Salvar.

↓

Administrador visualiza.

7.21 Fluxo de Compartilhamento

Produto.

↓

Compartilhar.

↓

Escolher canal.

↓

Registrar compartilhamento.

↓

Abrir aplicativo.

7.22 Fluxo de Visualização

Sempre que abrir um produto.

Abrir Produto

↓

Registrar visualização

↓

Atualizar estatísticas
7.23 Fluxo de Cadastro de Produto

Administrador.

↓

Novo Produto.

↓

Informações.

↓

Preço.

↓

Imagens.

↓

Estoque.

↓

Salvar.

↓

Produto publicado.

7.24 Fluxo de Atualização de Estoque

Administrador.

↓

Editar Produto.

↓

Novo estoque.

↓

Salvar.

↓

Verificar favoritos.

↓

Criar notificações.

7.25 Fluxo de Promoção

Administrador.

↓

Editar Produto.

↓

Adicionar promoção.

↓

Salvar.

↓

Criar notificações.

↓

Clientes visualizam aviso.

7.26 Fluxo de Categorias

Administrador.

↓

Nova Categoria.

↓

Nome.

↓

Imagem.

↓

Salvar.

↓

Disponível no catálogo.

7.27 Fluxo de Dashboard

Administrador.

↓

Login.

↓

Dashboard.

↓

Visualizar indicadores.

↓

Tomar decisões.

7.28 Fluxo de Relatórios

Administrador.

↓

Relatórios.

↓

Escolher período.

↓

Visualizar.

↓

Exportação (futura).

7.29 Fluxo de Configurações

Administrador.

↓

Configurações.

↓

Empresa.

↓

Logo.

↓

Banner.

↓

WhatsApp.

↓

Salvar.

↓

Catálogo atualizado.

7.30 Fluxo de Exclusão

Produtos.

↓

Desativar.

↓

Ocultar catálogo.

↓

Preservar histórico.

Categorias.

↓

Verificar produtos.

↓

Permitir exclusão.

7.31 Fluxo de Auditoria

Administrador altera estoque.

↓

Registrar log.

↓

Salvar usuário.

↓

Salvar data.

↓

Salvar empresa.

7.32 Fluxo de Logout

Cliente.

↓

Logout.

↓

Limpar sessão.

↓

Página inicial.

Administrador.

↓

Logout.

↓

Tela login.

7.33 Fluxos de Exceção

O sistema deverá tratar adequadamente situações inesperadas.

Produto indisponível durante o pedido

Caso o estoque seja alterado enquanto o cliente está com o carrinho aberto:

O sistema deverá validar novamente o estoque antes de criar o pedido.
Informar quais itens ficaram indisponíveis.
Permitir ao cliente ajustar o carrinho.
Produto desativado

Caso um produto seja desativado:

Links antigos continuarão funcionando.
A página deverá informar que o produto não está mais disponível.
Exibir produtos semelhantes da mesma categoria.
Empresa inativa

Caso uma empresa esteja desativada:

O catálogo público deverá exibir uma página de manutenção personalizada.
A área administrativa permanecerá acessível apenas para administradores autorizados.
7.34 Fluxos de Notificações Internas

Além das notificações para clientes, o sistema deverá gerar alertas para administradores.

Exemplos:

Estoque abaixo do mínimo.
Novas solicitações de encomenda.
Novas avaliações aguardando moderação.
Falhas em uploads.
Pedidos enviados recentemente.

Esses alertas deverão aparecer no dashboard administrativo.

7.35 Fluxo Completo da Jornada Principal

A jornada abaixo representa o fluxo mais importante do sistema e deverá receber atenção especial durante o desenvolvimento.

Cliente acessa o catálogo

↓

Pesquisa ou navega por categorias

↓

Encontra um produto

↓

Visualiza detalhes

↓

Adiciona ao carrinho

↓

Continua comprando (opcional)

↓

Finaliza pedido

↓

Sistema valida estoque

↓

Sistema salva pedido

↓

Sistema registra estatísticas

↓

Sistema gera mensagem

↓

WhatsApp é aberto

↓

Cliente conversa com a empresa

↓

Administrador confirma o pedido

↓

Pedido concluído

Este fluxo deverá ser otimizado para exigir o menor número possível de cliques e oferecer feedback imediato em todas as etapas.

7.36 Fluxo de Evolução Futura

A arquitetura deverá suportar a inclusão de novos fluxos sem alterar os existentes.

Exemplos previstos:

Pagamento via Pix.
Pagamento com cartão.
Rastreamento de entregas.
Programa de fidelidade.
Cashback.
Cupons.
Aplicativo mobile.
Notificações push.
Integração com WhatsApp Business API.

Essas funcionalidades deverão reutilizar os fluxos principais sempre que possível.

Resultado Esperado

Ao final deste capítulo, todas as jornadas dos usuários estarão completamente definidas, desde o primeiro acesso até a conclusão do pedido e sua gestão pela administradora. Os fluxos contemplam visitantes, clientes autenticados e administradores, incluindo cenários de sucesso, exceções e futuras evoluções. Com isso, o comportamento esperado da aplicação fica formalizado e pronto para orientar tanto a implementação quanto a criação dos testes funcionais.
Capítulo 8 — Painel Administrativo (Backoffice)
PRD — Capítulo 8
Painel Administrativo
Objetivo

Este capítulo define toda a área administrativa da plataforma.

O painel administrativo será o centro de gerenciamento da empresa, permitindo controlar produtos, categorias, clientes, pedidos, estoque, avaliações e configurações.

A interface deverá ser extremamente simples, priorizando produtividade e rapidez.

8.1 Objetivos do Painel

O painel deverá permitir que a administradora consiga gerenciar toda a empresa sem depender de terceiros.

Todas as operações importantes deverão ser realizadas através dele.

O painel deverá ser:

rápido;
intuitivo;
organizado;
responsivo;
seguro.
8.2 Estrutura Geral

O painel será dividido em módulos.

Dashboard

Produtos

Categorias

Pedidos

Clientes

Encomendas

Avaliações

Relatórios

Configurações

Minha Conta

Todos os módulos deverão seguir a mesma identidade visual.

8.3 Layout Geral
Desktop
┌────────────────────────────────────────────────────────────┐
│ Header Superior                                            │
├──────────────┬─────────────────────────────────────────────┤
│ Menu Lateral │                                             │
│              │               Conteúdo                      │
│              │                                             │
│              │                                             │
└──────────────┴─────────────────────────────────────────────┘
Mobile
┌──────────────────────────────────────┐
│ Header                               │
├──────────────────────────────────────┤
│ Conteúdo                             │
│                                      │
│                                      │
├──────────────────────────────────────┤
│ Bottom Navigation                    │
└──────────────────────────────────────┘
8.4 Menu Lateral

O menu deverá possuir ícones e texto.

Itens

🏠 Dashboard

📦 Produtos

🗂 Categorias

🛒 Pedidos

👥 Clientes

📋 Encomendas

⭐ Avaliações

📈 Relatórios

⚙ Configurações

🙍 Minha Conta

Sempre destacar página atual.

8.5 Cabeçalho Administrativo

Elementos

Pesquisa global

↓

Notificações

↓

Empresa

↓

Perfil

↓

Menu usuário

8.6 Dashboard

Esta será a tela mais importante para a administradora.

Ela deverá responder imediatamente perguntas como:

Como estão minhas vendas?
Quais produtos mais vendem?
Quais estão acabando?
Quantos pedidos recebi hoje?
Quais clientes mais compram?
8.7 Cards do Dashboard

Primeira linha.

Produtos

Categorias

Clientes

Pedidos

Segunda linha.

Produtos sem estoque

Estoque baixo

Encomendas

Avaliações pendentes

Terceira linha.

Visualizações hoje

Compartilhamentos

Favoritos

Pedidos WhatsApp

Cada card deverá mostrar:

Valor atual

Variação

Ícone

Cor indicativa

8.8 Gráficos

Dashboard deverá possuir gráficos.

Pedidos por dia.

↓

Produtos vendidos.

↓

Categorias.

↓

Visualizações.

↓

Novos clientes.

Gráficos simples.

Nunca exagerar.

8.9 Alertas Inteligentes

Dashboard deverá mostrar alertas.

Exemplos

5 produtos acabando.

↓

12 clientes aguardando reposição.

↓

3 avaliações pendentes.

↓

4 produtos sem imagem.

↓

2 categorias vazias.
8.10 Produtos

Lista.

Pesquisa.

Filtros.

Ordenação.

Botão

Novo Produto.

Cada linha

Imagem.

Nome.

Categoria.

Preço.

Promoção.

Estoque.

Status.

Ações.

8.11 Cadastro de Produto

Organizado em abas.

Aba Geral

Nome

Categoria

Marca

SKU

Código de barras

Descrição

Aba Preços

Preço de custo

Preço de venda

Promoção

Margem (calculada automaticamente)

Aba Estoque

Quantidade

Estoque mínimo

Status

Aba Imagens

Upload múltiplo

Imagem principal

Reordenar

Excluir

Aba SEO

Slug

Título

Descrição

Open Graph

Aba Estatísticas

Visualizações

Compartilhamentos

Favoritos

Pedidos

Avaliações

Conversão

8.12 Categorias

Lista simples.

Nome.

Imagem.

Quantidade produtos.

Status.

Editar.

Excluir.

8.13 Clientes

Tabela.

Nome.

Telefone.

Pedidos.

Última compra.

Valor gasto.

Ao abrir cliente.

Mostrar.

Dados.

Pedidos.

Favoritos.

Avaliações.

Notificações.

Encomendas.

8.14 Pedidos

Tela muito importante.

Filtros

Hoje

Semana

Mês

Status

Cliente

Pesquisa

Tabela

Número

Cliente

Itens

Valor

Status

Data

WhatsApp

Ao abrir pedido.

Mostrar.

Produtos.

Quantidade.

Preço.

Mensagem enviada.

Histórico.

8.15 Encomendas

Produtos sem estoque.

Mostrar.

Produto.

Cliente.

Quantidade.

Data.

Status.

Quando estoque voltar.

Sistema pergunta.

Deseja avisar clientes interessados?

↓

Criar notificações.

8.16 Avaliações

Lista.

Produto.

Cliente.

Nota.

Comentário.

Data.

Status.

Ações.

Aprovar.

Ocultar.

Responder (futuro).

8.17 Favoritos

Administrador poderá visualizar.

Produtos mais favoritados.

Quantidade.

Conversão.

Esses dados ajudam na compra de estoque.

8.18 Compartilhamentos

Ranking.

Produto.

WhatsApp.

Facebook.

Instagram.

Copiar Link.

Total.

8.19 Visualizações

Dashboard.

Mais vistos.

Hoje.

Semana.

Mês.

Ano.

Também mostrar.

Conversão.

500 visualizações

↓

90 pedidos

↓

55 vendas
8.20 Relatórios

Primeira versão.

Pedidos.

Produtos.

Categorias.

Clientes.

Avaliações.

Estoque.

Filtros.

Hoje.

Semana.

Mês.

Ano.

Personalizado.

8.21 Configurações da Empresa

Dados.

Nome.

Logo.

Banner.

WhatsApp.

Instagram.

Facebook.

Cidade.

Estado.

Descrição.

Visual.

Cor Primária.

Cor Secundária.

Favicon.

Imagem Compartilhamento.

8.22 Minha Conta

Administrador.

Nome.

Foto.

Telefone.

Email.

Alterar senha.

8.23 Pesquisa Global

Disponível em todo painel.

Pesquisar.

Produtos.

Clientes.

Pedidos.

Categorias.

Resultados rápidos.

8.24 Ações em Massa

Produtos.

Selecionar vários.

↓

Desativar.

↓

Alterar categoria.

↓

Exportar.

↓

Excluir (quando permitido).

8.25 Upload de Imagens

Upload múltiplo.

Drag and Drop.

Compressão automática.

Pré-visualização.

Reordenação.

Imagem principal.

8.26 Logs Administrativos

Administrador poderá visualizar.

Quem alterou.

Quando.

Qual módulo.

Qual ação.

Exemplo.

Produto editado.

↓

João.

↓

15:20.

↓

Alterou preço.

8.27 Centro de Notificações

Área administrativa também possuirá notificações.

Exemplos.

Novo pedido.

Nova avaliação.

Novo cliente.

Produto sem estoque.

Erro upload.

8.28 Sistema de Busca

Todas as tabelas deverão possuir.

Pesquisa instantânea.

Filtros.

Paginação.

Ordenação.

8.29 Estados das Telas

Cada módulo deverá possuir.

Loading.

Skeleton.

Estado vazio.

Erro.

Permissão negada.

8.30 Responsividade

Embora seja um painel administrativo, ele deverá funcionar perfeitamente em smartphones e tablets.

No mobile:

Menu lateral transformado em Drawer.
Cards reorganizados em coluna única.
Tabelas com rolagem horizontal quando necessário.
Ações agrupadas em menus de contexto.

O objetivo é permitir que a administradora gerencie o catálogo diretamente pelo celular.

8.31 Segurança Administrativa

A área administrativa deverá seguir requisitos rigorosos:

Acesso apenas para administradores autenticados.
Todas as rotas protegidas por middleware.
Sessões com expiração configurável.
Verificação de company_id em todas as consultas.
Registro de auditoria para ações críticas.
Proteção contra acesso direto a URLs administrativas sem autenticação.
8.32 Métricas Inteligentes

Além dos indicadores tradicionais, o dashboard deverá apresentar métricas que auxiliem na tomada de decisão.

Produtos
Taxa de conversão (visualizações → pedidos).
Produtos mais adicionados ao carrinho.
Produtos mais abandonados no carrinho.
Produtos com maior taxa de recompra.
Produtos com menor giro.
Clientes
Clientes mais ativos.
Clientes sem compras nos últimos 90 dias.
Ticket médio.
Frequência de compra.
Catálogo
Produtos mais pesquisados.
Categorias mais acessadas.
Origem dos compartilhamentos (quando disponível).

Essas informações deverão ser apresentadas de forma simples e visual.

8.33 Dashboard Personalizável

O painel deverá ser preparado para permitir, em versões futuras, que a administradora personalize os widgets exibidos.

Exemplos:

Reordenar cards.
Ocultar indicadores.
Definir período padrão.
Escolher gráficos favoritos.

Na versão inicial, essa personalização não será implementada, mas a arquitetura dos componentes deverá permitir essa evolução.

8.34 Checklist Operacional Diário

Como diferencial, o dashboard deverá possuir um bloco opcional chamado "Resumo do Dia", contendo:

Novos pedidos recebidos.
Produtos sem estoque.
Produtos com estoque baixo.
Clientes aguardando reposição.
Avaliações pendentes.
Produtos adicionados recentemente.
Total de pedidos enviados via WhatsApp no dia.

Esse resumo deverá ajudar a administradora a iniciar seu expediente sabendo exatamente quais ações exigem atenção.
Capítulo 9 — Arquitetura de Desenvolvimento e Estrutura do Código
PRD — Capítulo 9
Arquitetura Técnica e Padrões de Desenvolvimento
Objetivo

Este capítulo define toda a arquitetura técnica da aplicação.

O objetivo é garantir que o projeto seja organizado, escalável, seguro e de fácil manutenção.

Toda implementação deverá seguir rigorosamente este documento.

9.1 Stack Tecnológica

A aplicação deverá utilizar exclusivamente as tecnologias abaixo.

Frontend
Next.js 16 (App Router)
React 19
TypeScript
Tailwind CSS v4
shadcn/ui
Lucide React
Framer Motion
Backend
Next.js Server Actions
Route Handlers
Supabase
Banco de Dados
PostgreSQL
Supabase Database
Autenticação
Supabase Auth
Login personalizado utilizando telefone + senha
Armazenamento
Supabase Storage
Deploy
Vercel
Versionamento
Git
GitHub
9.2 Filosofia da Arquitetura

Todo o sistema deverá seguir cinco princípios.

Simplicidade

Nunca criar complexidade desnecessária.

Reutilização

Todo código deverá ser reutilizável.

Escalabilidade

Preparado para milhares de empresas.

Segurança

Validação sempre no servidor.

Nunca confiar no frontend.

Performance

Priorizar Server Components.

9.3 Estrutura do Projeto
src/

app/

components/

features/

hooks/

services/

lib/

actions/

repositories/

schemas/

types/

utils/

constants/

providers/

contexts/

middleware/

styles/

i18n/
9.4 Organização por Feature

Cada módulo deverá possuir sua própria estrutura.

Exemplo

features/

products/

customers/

orders/

categories/

dashboard/

reviews/

favorites/

notifications/

Cada feature conterá.

components

actions

hooks

types

schemas

services

utils
9.5 Componentes

Dividir componentes em três grupos.

UI

Botões.

Inputs.

Cards.

Dialogs.

Shared

Componentes compartilhados.

Header.

Footer.

Search.

Sidebar.

Feature

Componentes exclusivos de um módulo.

ProductCard.

OrderStatus.

CustomerTable.

Nunca misturar responsabilidades.

9.6 Server Components

Sempre utilizar quando possível.

Ideal para.

Catálogo.

Categorias.

Produtos.

Dashboard.

Relatórios.

Evitar Client Components desnecessários.

9.7 Client Components

Utilizar apenas quando houver.

Interatividade.

Eventos.

Animações.

Estados locais.

9.8 Server Actions

Toda escrita deverá ocorrer via Server Actions.

Exemplos.

Criar Produto.

Editar Produto.

Criar Pedido.

Cadastrar Cliente.

Favoritar Produto.

Avaliar Produto.

Nunca manipular banco diretamente pelo cliente.

9.9 Route Handlers

Utilizar apenas quando necessário.

Exemplos.

Webhook.

Open Graph.

Upload.

Integrações futuras.

9.10 Organização das Actions
actions/

products/

customers/

orders/

categories/

reviews/

Cada action deverá executar apenas uma responsabilidade.

Exemplo.

createProduct()

updateProduct()

deleteProduct()

restoreProduct()
9.11 Repository Pattern

Todo acesso ao banco deverá passar por repositories.

Exemplo.

ProductRepository

CustomerRepository

OrderRepository

ReviewRepository

Nunca acessar Supabase diretamente em componentes.

9.12 Services

Services conterão regras de negócio complexas.

Exemplos.

OrderService

NotificationService

StockService

StatisticsService

WhatsAppService

9.13 Validação

Utilizar.

Zod.

Todos os formulários.

Todas as actions.

Todas as APIs.

Nunca confiar apenas na validação frontend.

9.14 Tipagem

Nunca utilizar.

any

Sempre utilizar.

Interfaces.

Types.

Enums.

9.15 Enums

Criar enums para.

Pedido.

Promoção.

Notificações.

Status.

Papéis.

Exemplo.

enum OrderStatus {

Draft,

Sent,

Confirmed,

Completed,

Cancelled

}
9.16 Hooks

Criar apenas para lógica reutilizável.

Exemplos.

useCart

useFavorite

useSearch

usePagination

useNotifications
9.17 Contexts

Utilizar apenas quando necessário.

Exemplos.

Carrinho.

Tema.

Empresa.

Autenticação.

Evitar Context para dados grandes.

9.18 Estado Global

Priorizar.

Server State.

↓

URL.

↓

Local State.

↓

Context.

Evitar bibliotecas de gerenciamento global sem necessidade.

9.19 Cache

Utilizar recursos nativos do Next.js.

ISR quando possível.

Revalidate.

Tag Cache.

Produtos deverão atualizar automaticamente após edição.

9.20 Estrutura de Pastas do App Router
app/

(catalog)

(admin)

(auth)

api/

layout.tsx

page.tsx

Cada área possuirá.

Layout próprio.

9.21 Middleware

Middleware deverá verificar.

Empresa.

Sessão.

Permissões.

Idioma (futuro).

9.22 Multiempresa

Toda consulta deverá utilizar.

company_id

Nunca esquecer esse filtro.

Toda repository deverá receber.

companyId

Como parâmetro obrigatório.

9.23 Segurança

Nunca confiar.

IDs.

Preço.

Estoque.

Empresa.

Sempre validar no servidor.

9.24 Uploads

Uploads serão enviados para.

Supabase Storage.

Organização.

companies/

products/

categories/

avatars/
9.25 Imagens

Todas as imagens deverão possuir.

Lazy Loading.

Compressão.

Otimização.

Placeholder.

9.26 SEO

Todas as páginas públicas deverão possuir.

Metadata.

Open Graph.

Twitter Cards.

Canonical.

Schema.org.

9.27 Internacionalização

A arquitetura deverá ser preparada para múltiplos idiomas.

Estrutura.

messages/

pt

en

es

Mesmo que inicialmente apenas o português seja utilizado.

9.28 Logs

Criar sistema de logs.

Produtos.

Pedidos.

Estoque.

Categorias.

Configurações.

9.29 Tratamento de Erros

Criar classes específicas.

Exemplo.

ValidationError

NotFoundError

AuthenticationError

AuthorizationError

BusinessRuleError

Nunca retornar erro bruto do banco.

9.30 Organização do Código

Uma função.

↓

Uma responsabilidade.

Um arquivo.

↓

Um objetivo.

Nunca criar arquivos gigantes.

9.31 Convenções de Nomenclatura
Arquivos
product-card.tsx
create-product.ts
customer-service.ts
Componentes

PascalCase

ProductCard
CustomerTable
OrderModal
Hooks
useCart
useOrders
useProducts
Constantes
MAX_IMAGES
DEFAULT_PAGE_SIZE
Funções

camelCase

createOrder
updateProduct
calculateDiscount
9.32 Qualidade de Código

Todo código deverá seguir:

ESLint
Prettier
TypeScript Strict Mode
Imports organizados automaticamente
Zero warnings de lint antes do deploy
9.33 Testes

A arquitetura deverá ser preparada para testes.

Unitários
Services
Utils
Schemas
Integração
Repositories
Server Actions
E2E
Cadastro
Login
Pedido
Favoritos
Avaliações

Ferramentas recomendadas:

Vitest
Playwright
9.34 Monitoramento

Preparar integração com:

Vercel Analytics
Vercel Speed Insights
Sentry (opcional)
Logs do Supabase
9.35 Performance

Objetivos mínimos:

Lighthouse acima de 90.
LCP inferior a 2,5 segundos.
CLS inferior a 0,1.
TTFB otimizado.

Boas práticas:

Code Splitting.
Lazy Loading.
Dynamic Imports.
Otimização de imagens.
Server Components como padrão.
9.36 Arquitetura para SaaS

O sistema deverá ser preparado para milhares de empresas.

Cada empresa terá:

Catálogo independente.
Produtos independentes.
Clientes independentes.
Pedidos independentes.
Configurações independentes.
Arquivos independentes.

Toda a arquitetura deverá garantir isolamento completo entre empresas.

9.37 Estrutura para Evoluções Futuras

A arquitetura deverá permitir adicionar futuramente:

Aplicativo React Native.
API pública.
Integração com ERP.
Integração com marketplaces.
Integração com WhatsApp Business API.
Pagamentos online.
Programa de fidelidade.
Cashback.
Cupons.
Múltiplos administradores por empresa.

Essas funcionalidades deverão reutilizar os módulos existentes.

9.38 Padrões Obrigatórios para o Antigravity

Durante a implementação, o Antigravity deverá seguir obrigatoriamente:

Componentização máxima.
Código limpo e legível.
Nenhuma lógica de negócio em componentes visuais.
Todas as regras de negócio em Services ou Server Actions.
Todo acesso ao banco via Repository Pattern.
Todos os formulários com validação Zod.
Todos os componentes reutilizáveis.
Tipagem completa em TypeScript.
Uso consistente do Design System.
Respeito integral às regras descritas nos capítulos anteriores.
Capítulo 10 — Plano de Implementação, Roadmap e Critérios de Entrega
PRD — Capítulo 10
Plano de Implementação
Objetivo

Este capítulo define como o sistema deverá ser desenvolvido, testado e entregue.

O objetivo é organizar o projeto em fases, permitindo uma evolução contínua sem comprometer a estabilidade da aplicação.

O desenvolvimento seguirá uma estratégia incremental, entregando funcionalidades completas em cada etapa.

10.1 Filosofia de Desenvolvimento

O projeto deverá seguir cinco princípios fundamentais:

Entregar valor rapidamente.
Desenvolver módulos independentes.
Garantir qualidade antes de adicionar novas funcionalidades.
Evitar retrabalho.
Manter a aplicação sempre utilizável.

Cada fase deverá resultar em uma versão funcional do sistema.

10.2 Estratégia de Desenvolvimento

O projeto será dividido em quatro grandes fases:

Fase 1

Infraestrutura

↓

Fase 2

Área Pública

↓

Fase 3

Painel Administrativo

↓

Fase 4

Otimizações e Evoluções

Cada fase dependerá da conclusão da anterior.

10.3 Fase 1 — Infraestrutura

Objetivo:

Preparar toda a base técnica do projeto.

Entregas
Configuração do Next.js.
Configuração do Supabase.
Banco de dados.
RLS.
Autenticação.
Estrutura de pastas.
Design System.
Componentes base.
Layout principal.
Configuração do SaaS.
Middleware.
Sistema de temas.
Upload de imagens.
Critérios de aceite
Projeto compila sem erros.
Login administrativo funcionando.
Banco de dados configurado.
Estrutura pronta para receber funcionalidades.
10.4 Fase 2 — Área Pública

Objetivo:

Entregar um catálogo totalmente funcional para os clientes.

Funcionalidades
Página inicial.
Categorias.
Produtos.
Busca.
Filtros.
Página de produto.
Carrinho.
Compartilhamento.
Favoritos.
Cadastro de clientes.
Login.
Recuperação de senha.
Solicitação de encomenda.
Avaliações.
Pedido via WhatsApp.
Critérios de aceite
Cliente consegue navegar.
Cliente consegue montar carrinho.
Pedido é salvo.
WhatsApp abre corretamente.
Sistema responsivo.
10.5 Fase 3 — Painel Administrativo

Objetivo:

Permitir gerenciamento completo da empresa.

Funcionalidades

Dashboard.

Produtos.

Categorias.

Clientes.

Pedidos.

Encomendas.

Avaliações.

Configurações.

Relatórios.

Uploads.

Logs.

Critérios de aceite

Administrador consegue gerenciar completamente seu catálogo.

10.6 Fase 4 — Otimizações

Objetivo

Melhorar desempenho.

Melhorar UX.

Adicionar inteligência.

Funcionalidades

Dashboard avançado.

Relatórios.

Métricas.

SEO.

Performance.

Micro animações.

Otimizações.

10.7 Ordem de Desenvolvimento

A implementação deverá seguir exatamente a sequência abaixo.

Etapa 1

Infraestrutura

Etapa 2

Autenticação

Etapa 3

Empresas

Etapa 4

Categorias

Etapa 5

Produtos

Etapa 6

Carrinho

Etapa 7

Pedidos

Etapa 8

WhatsApp

Etapa 9

Clientes

Etapa 10

Favoritos

Etapa 11

Avaliações

Etapa 12

Encomendas

Etapa 13

Dashboard

Etapa 14

Relatórios

Etapa 15

Otimizações

10.8 MVP (Versão 1.0)

A primeira versão deverá conter apenas funcionalidades essenciais.

Área Pública
Catálogo.
Categorias.
Pesquisa.
Produto.
Carrinho.
Pedido.
WhatsApp.
Cadastro.
Login.
Recuperação de senha.
Administração
Dashboard.
Produtos.
Categorias.
Clientes.
Pedidos.
Configurações.

Essa versão deverá ser totalmente utilizável por uma empresa real.

10.9 Versão 1.1

Adicionar

Favoritos.

Avaliações.

Encomendas.

Compartilhamentos.

Visualizações.

Notificações.

10.10 Versão 1.2

Adicionar

Relatórios.

Dashboard inteligente.

SEO avançado.

Métricas.

Melhorias de UX.

10.11 Versão 2.0

Adicionar

Programa de fidelidade.

Cupons.

Cashback.

API pública.

Integrações.

Marketplace.

Aplicativo.

10.12 Critérios de Qualidade

Nenhuma funcionalidade será considerada concluída sem atender aos seguintes requisitos:

Funcional

A funcionalidade realiza corretamente o objetivo proposto.

Visual

Está de acordo com o Design System.

Responsiva

Funciona em celulares, tablets e desktops.

Segura

Todas as validações ocorrem no servidor.

Performática

Carregamento rápido e uso eficiente de recursos.

Testada

Possui testes ou foi validada manualmente conforme o plano de testes.

10.13 Plano de Testes

Cada funcionalidade deverá ser validada em três níveis.

Testes Unitários
Validação de schemas.
Services.
Funções utilitárias.
Testes de Integração
Repositories.
Server Actions.
Autenticação.
Banco de dados.
Testes End-to-End

Fluxos completos do usuário.

Exemplos:

Cadastro.
Login.
Pedido.
Favoritos.
Avaliações.
Solicitação de encomenda.
10.14 Checklist por Entrega

Antes de concluir qualquer funcionalidade, verificar:

Código revisado.
TypeScript sem erros.
ESLint sem avisos.
Componentes reutilizáveis.
Responsividade validada.
Acessibilidade básica atendida.
Testes executados.
Banco atualizado.
Documentação atualizada.

Somente após esse checklist a funcionalidade poderá ser considerada pronta.

10.15 Estratégia de Deploy
Ambiente de Desenvolvimento

Uso local com Supabase e variáveis de ambiente.

Ambiente de Homologação

Versão para testes internos.

Ambiente de Produção

Hospedado na Vercel com Supabase em produção.

Todo deploy deverá passar por homologação antes de ser publicado.

10.16 Migrações de Banco

Toda alteração estrutural deverá ser realizada através de migrações versionadas.

Regras:

Nunca alterar tabelas manualmente em produção.
Toda migração deve ser reversível quando possível.
Nomear migrações de forma descritiva.
Validar em homologação antes da produção.
10.17 Versionamento

O projeto seguirá Versionamento Semântico (SemVer).

Exemplos:

1.0.0 → Primeira versão estável

1.0.1 → Correção de bugs

1.1.0 → Nova funcionalidade compatível

2.0.0 → Alterações significativas

Cada versão deverá possuir registro de mudanças (Changelog).

10.18 Estratégia para SaaS

A implementação deverá ser preparada desde o início para múltiplas empresas.

Cada empresa possuirá:

Banco compartilhado com isolamento por company_id.
Configurações independentes.
Produtos independentes.
Clientes independentes.
Arquivos independentes.
Métricas independentes.

O crescimento do número de empresas não deverá exigir alterações estruturais na aplicação.

10.19 Critérios de Aceite do MVP

O MVP será considerado concluído quando:

Uma empresa conseguir cadastrar seu catálogo.
Clientes conseguirem navegar pelo catálogo.
Produtos puderem ser pesquisados.
O carrinho funcionar corretamente.
Pedidos forem registrados no banco.
O WhatsApp abrir com a mensagem gerada automaticamente.
O administrador conseguir gerenciar produtos, categorias e pedidos.
O sistema funcionar corretamente em dispositivos móveis.
10.20 Preparação para Escalabilidade

A arquitetura deverá suportar:

Milhares de empresas.
Centenas de milhares de produtos.
Alto volume de acessos simultâneos.
Crescimento modular da aplicação.

Todas as decisões técnicas deverão considerar a escalabilidade desde o início.

10.21 Manutenção e Evolução

Após o lançamento, o projeto deverá seguir um ciclo contínuo de melhoria.

Fluxo recomendado:

Planejamento

↓

Desenvolvimento

↓

Testes

↓

Homologação

↓

Deploy

↓

Monitoramento

↓

Feedback dos usuários

↓

Nova versão

Esse ciclo deverá ser repetido continuamente para garantir evolução consistente do sistema.

10.22 Roadmap Estratégico
Versão	Objetivo Principal	Funcionalidades
1.0	MVP funcional	Catálogo, pedidos via WhatsApp, painel administrativo básico
1.1	Engajamento	Favoritos, avaliações, notificações e encomendas
1.2	Inteligência	Relatórios, dashboards e métricas avançadas
2.0	Expansão	Fidelidade, cupons, aplicativo, API e integrações
3.0	Plataforma SaaS completa	Multiusuários, automações, integrações avançadas e ecossistema de parceiros
10.23 Recomendações Estratégicas (Importante)

Embora o MVP atenda inicialmente uma única revendedora de cosméticos, a arquitetura deverá ser construída desde o primeiro dia como um SaaS.

Isso significa que:

Nenhuma regra poderá assumir que existe apenas uma empresa.
Nenhum componente deverá depender de uma única identidade visual.
Nenhum dado poderá ser compartilhado entre empresas.
Toda funcionalidade deverá ser reutilizável.

Essa decisão reduz significativamente o retrabalho caso o produto seja comercializado futuramente para outros lojistas.

Resultado Esperado

Ao final deste capítulo, o projeto estará completamente planejado do ponto de vista de execução. A sequência de desenvolvimento, critérios de qualidade, estratégia de testes, deploy e evolução da plataforma estarão definidos, reduzindo riscos e facilitando tanto o desenvolvimento por equipes quanto por agentes de IA.

Conclusão do PRD

Com os dez capítulos definidos, este documento passa a representar a especificação funcional e técnica completa da plataforma. Ele descreve a visão do produto, arquitetura, banco de dados, regras de negócio, interface, experiência do usuário, painel administrativo, padrões de desenvolvimento e plano de implementação.

Esse nível de detalhamento é suficiente para orientar o desenvolvimento por equipes humanas ou ferramentas como o Antigravity, servindo como a principal fonte de verdade para todas as decisões de implementação do projeto.