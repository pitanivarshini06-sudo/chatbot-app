const express = require("express");
const router = express.Router();
const verifyToken =  require("../middleware/authMiddleware");
const {
    createChat,
    getAllChats,
    getChatById,
    updateChat,
    deleteChat
} = require("../controllers/chatController");


// Protect Every Router
router.use(verifyToken);
router.post("/", createChat);
router.get("/", getAllChats);
router.get("/:id", getChatById);
router.put("/:id", updateChat);
router.delete("/:id", deleteChat);
module.exports = router;