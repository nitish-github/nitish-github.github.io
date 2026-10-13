UPDATE articles
SET title = ?, slug = ?, category_id = ?, tags = ?, summary = ?,
    "references" = ?, updatedAt = ?, contentBlocks = ?, owner_id = ?
WHERE id = ? AND owner_id = ?;
