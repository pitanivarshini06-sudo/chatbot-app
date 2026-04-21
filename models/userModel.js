const db = require('../config/db');

// Create user
const createUser = async (user) => {
    const connection = await db;
    const sql = 'INSERT INTO users (username, password) VALUES (?, ?)';
    const result = await connection.execute(sql, [user.name, user.password]);
    return result[0];
};

// Find user by name
const findUserByName = async (username) => {
    const connection = await db;
    const sql = 'SELECT * FROM users WHERE username = ?';
    const [rows] = await connection.execute(sql, [username]);
    return rows;
};


module.exports = { createUser, findUserByName };
