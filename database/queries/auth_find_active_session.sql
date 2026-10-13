SELECT users.id, users.email, sessions.token, sessions.expiresAt
FROM sessions
JOIN users ON users.id = sessions.user_id
WHERE sessions.token = ?;
