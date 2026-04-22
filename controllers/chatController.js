const { createMessage, getAllMessages, getMessageById, updateMessage, deleteMessage } = require('../models/messageModel');

// CREATE
exports.createChat = async (req, res) => {
    try {
        const { user_message, bot_reply } = req.body;
        await createMessage(user_message, bot_reply, req.user.id);
        res.status(201).json({ message: "Chat Created" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// GET ALL
exports.getAllChats = async (req, res) => {
    try {
        const chats = await getAllMessages(req.user.id);
        res.json(chats);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// GET BY ID
exports.getChatById = async (req, res) => {
    try {
        const chat = await getMessageById(req.params.id, req.user.id);
        if (!chat) return res.status(404).json({ message: "Chat not found" });
        res.json(chat);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// UPDATE
exports.updateChat = async (req, res) => {
    try {
        const { user_message, bot_reply } = req.body;
        await updateMessage(req.params.id, req.user.id, user_message, bot_reply);
        res.json({ message: "Chat Updated" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// DELETE
exports.deleteChat = async (req, res) => {
    try {
        await deleteMessage(req.params.id, req.user.id);
        res.json({ message: "Chat Deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};