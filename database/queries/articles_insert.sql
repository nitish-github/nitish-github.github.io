INSERT INTO articles
  (id, owner_id, title, slug, category_id, tags, summary, "references",
   createdAt, updatedAt, contentBlocks)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
