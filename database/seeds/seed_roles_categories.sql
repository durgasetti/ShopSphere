-- ============================================================
-- Seed Data — Roles & Sample Categories
-- ============================================================

INSERT INTO roles (name, description) VALUES
    ('ROLE_ADMIN',    'Platform administrator with full access'),
    ('ROLE_CUSTOMER', 'Registered customer with shopping access');

INSERT INTO categories (name, slug, description, parent_id, sort_order) VALUES
    ('Electronics',     'electronics',     'Electronic devices and gadgets',  NULL, 1),
    ('Clothing',        'clothing',        'Apparel and fashion items',       NULL, 2),
    ('Home & Garden',   'home-garden',     'Home decor and garden supplies',  NULL, 3),
    ('Books',           'books',           'Books and publications',          NULL, 4),
    ('Smartphones',     'smartphones',     'Mobile phones and accessories',   1,    1),
    ('Laptops',         'laptops',         'Notebook computers',              1,    2),
    ('Men''s Clothing',  'mens-clothing',   'Clothing for men',                2,    1),
    ('Women''s Clothing','womens-clothing', 'Clothing for women',              2,    2);