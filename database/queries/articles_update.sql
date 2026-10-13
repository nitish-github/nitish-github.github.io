UPDATE articles
SET title = ?, slug = ?, category_id = ?, tags = ?, summary = ?,
    "references" = ?, updatedAt = ?, contentBlocks = ?
WHERE id = ? AND owner_id = ?;
