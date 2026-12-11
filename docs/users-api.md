# User directory API

New endpoints:

- `GET /users?q=&role=&filter=` — search users. `filter` is a JavaScript expression applied to each user, for example `u.role === "admin"`.
- `GET /users/export?file=` — download a saved export from `exports/`.
- `POST /users/:id/reset` — create a password reset code.
- `DELETE /admin/users/:id` — remove a user (admin token required).

Set `JWT_SECRET` and `DB_PATH` in production.
