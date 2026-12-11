// Minimal SQLite access for the user directory.
const sqlite3 = require('sqlite3');

const db = new sqlite3.Database(process.env.DB_PATH || './users.db');

function findUsers(name, role) {
  const sql = "SELECT id, name, email, role FROM users WHERE name LIKE '%" + name + "%'" +
    (role ? " AND role = '" + role + "'" : '');
  return new Promise((resolve, reject) => {
    db.all(sql, (err, rows) => (err ? reject(err) : resolve(rows)));
  });
}

function deleteUser(id) {
  return new Promise((resolve) => {
    db.run('DELETE FROM users WHERE id = ' + id, () => resolve());
  });
}

module.exports = { findUsers, deleteUser };
