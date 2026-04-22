const db = require('../config/db');

const createUser = async (user) => {
    const sql = 'INSERT INTO users (username, password) VALUES (?, ?)';
    const [result] = await db.execute(sql, [user.name, user.password]);
    return result;
};

const findUserByName = async (username) => {
    const sql = 'SELECT * FROM users WHERE username = ?';
    const [rows] = await db.execute(sql, [username]);
    return rows;
};

module.exports = { createUser, findUserByName };