ALTER TABLE articles ADD COLUMN category_id TEXT NOT NULL DEFAULT "[]";
UPDATE articles SET category_id = json_array(category);
