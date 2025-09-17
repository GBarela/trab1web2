import Database from 'better-sqlite3';

export function deleteUser(id) {
    const stmt = db.prepare('DELETE FROM users WHERE id = ?');
    return stmt.run(id);
}

export function updateUser(user) {
    const stmt = db.prepare(`
        UPDATE users SET
            name = @name,
            username = @username,
            email = @email,
            password = @password,
            status = @status,
            role = @role
        WHERE id = @id
    `);
    return stmt.run(user);
}

export function getUserById(id) {
    const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
    return stmt.get(id);
}

const db = new Database('banco.db', {
    verbose: console.log,
    timeout: 10000
});

export function select(filter = {}, order = 'newest') {
    let query = 'SELECT * FROM users';
    const params = [];
    const conditions = [];
    if (filter.role) {
        conditions.push('role = ?');
        params.push(filter.role);
    }
    if (filter.status) {
        conditions.push('status = ?');
        params.push(filter.status);
    }
    if (conditions.length > 0) {
        query += ' WHERE ' + conditions.join(' AND ');
    }
    // Ordenação
    let orderBy = '';
    switch (order) {
        case 'oldest':
            orderBy = ' ORDER BY created_at ASC';
            break;
        case 'az':
            orderBy = ' ORDER BY name ASC';
            break;
        case 'za':
            orderBy = ' ORDER BY name DESC';
            break;
        case 'newest':
        default:
            orderBy = ' ORDER BY created_at DESC';
    }
    query += orderBy;
    const stm = db.prepare(query);
    const result = stm.all(...params);
    return result;
}


export function insertUser(user) {
    const stmt = db.prepare(`
        INSERT INTO users (name, username, email, password, status, role)
        VALUES (@name, @username, @email, @password, @status, @role)`);
    return stmt.run(user);
}
