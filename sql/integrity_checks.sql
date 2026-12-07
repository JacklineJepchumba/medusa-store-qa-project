-- Medusa v2 integrity checks (PostgreSQL). Read-only. Each query should return 0 rows when healthy.
-- Table/column names assume Medusa v2 defaults; verify with \dt and \d <table> on your version.

-- SQL-01: products without any variant
SELECT p.id, p.title FROM product p
LEFT JOIN product_variant v ON v.product_id = p.id AND v.deleted_at IS NULL
WHERE p.deleted_at IS NULL AND v.id IS NULL;

-- SQL-02: orders without items
SELECT o.id, o.display_id FROM "order" o
LEFT JOIN order_item oi ON oi.order_id = o.id AND oi.deleted_at IS NULL
WHERE o.deleted_at IS NULL AND oi.id IS NULL;

-- SQL-03: duplicate registered customer emails
SELECT lower(email) AS email, count(*) FROM customer
WHERE deleted_at IS NULL AND has_account = true
GROUP BY lower(email) HAVING count(*) > 1;

-- SQL-04: cart line items with non-positive quantity
SELECT id, cart_id, quantity FROM cart_line_item
WHERE deleted_at IS NULL AND quantity <= 0;

-- SQL-05: orphan order items
SELECT oi.id FROM order_item oi
LEFT JOIN "order" o ON o.id = oi.order_id
WHERE o.id IS NULL;

-- SQL-06: orders with missing/invalid email
SELECT id, display_id, email FROM "order"
WHERE deleted_at IS NULL AND (email IS NULL OR email NOT LIKE '%_@_%._%');

-- Cleanup of QA data (optional, NOT read-only).
-- Review the SELECT first; run the UPDATE only on a test database.
-- SELECT id, title FROM product WHERE title LIKE 'QA-%' AND deleted_at IS NULL;
-- UPDATE product SET deleted_at = now() WHERE title LIKE 'QA-%' AND deleted_at IS NULL;
