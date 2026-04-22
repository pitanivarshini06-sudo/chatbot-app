const db = require('../config/db');

// CREATE a new message
const createMessage = async (user_message, bot_reply, user_id) => {
    const sql = 'INSERT INTO chats (user_message, bot_reply, user_id) VALUES (?, ?, ?)';
    const [result] = await db.execute(sql, [user_message, bot_reply, user_id]);
    return result;
};

// GET all messages for a user
const getAllMessages = async (user_id) => {
    const sql = 'SELECT * FROM chats WHERE user_id = ? ORDER BY created_at DESC';
    const [rows] = await db.execute(sql, [user_id]);
    return rows;
};

// GET a single message by id
const getMessageById = async (id, user_id) => {
    const sql = 'SELECT * FROM chats WHERE id = ? AND user_id = ?';
    const [rows] = await db.execute(sql, [id, user_id]);
    return rows[0];
};

// UPDATE a message
const updateMessage = async (id, user_id, user_message, bot_reply) => {
    const sql = 'UPDATE chats SET user_message = ?, bot_reply = ? WHERE id = ? AND user_id = ?';
    const [result] = await db.execute(sql, [user_message, bot_reply, id, user_id]);
    return result;
};

// DELETE a message
const deleteMessage = async (id, user_id) => {
    const sql = 'DELETE FROM chats WHERE id = ? AND user_id = ?';
    const [result] = await db.execute(sql, [id, user_id]);
    return result;
};

module.exports = { createMessage, getAllMessages, getMessageById, updateMessage, deleteMessage };