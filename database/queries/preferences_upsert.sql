INSERT INTO user_preferences (user_id, theme) VALUES (?, ?)
ON CONFLICT(user_id) DO UPDATE SET theme = excluded.theme;
