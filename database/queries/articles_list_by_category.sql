SELECT * FROM articles
WHERE EXISTS (
  SELECT 1 FROM json_each(articles.category_id) WHERE value = ?
)
ORDER BY updatedAt DESC;
