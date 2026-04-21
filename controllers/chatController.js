const db = require('../config/db');

exports.createChat = async (req, res) => {
    try {
        const connection = await db;
        const { user_message, bot_reply } = req.body;

        await connection.query(
            "INSERT INTO chats(user_message, bot_reply, user_id) VALUES (?,?,?)",
            [user_message, bot_reply, req.user.id]
        );

        res.json({
            message: "Chat Created"
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// GET ALL CHATS
exports.getAllChats = async (req, res) => {
    try {
        const connection = await db;
        const [rows] = await connection.execute("SELECT * FROM chats WHERE user_id=? ORDER BY id DESC", [req.user.id]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getChatById = async (req, res) => {
    try {
        const connection = await db;
        const [rows] = await connection.execute( "SELECT * FROM chats WHERE id=? AND user_id=?", [req.params.id, req.user.id]);
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
// UPDATE CHAT
exports.updateChat = async (req, res) => {
    try {
        const connection = await db;
        const { user_message, bot_reply } = req.body;
        await connection.execute("UPDATE chats SET user_message=?, bot_reply=? WHERE id=? AND user_id=?",[user_message, bot_reply, req.params.id, req.user.id]);
        res.json({message: "Chat Updated"});
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
// DELETE CHAT
exports.deleteChat = async (req, res) => {
    try {
        const connection = await db;
        await connection.execute("DELETE FROM chats WHERE id=? AND user_id=?", [req.params.id, req.user.id]);
        res.json({message: "Chat Deleted"});
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};