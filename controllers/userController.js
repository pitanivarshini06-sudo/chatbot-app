const bcrypt = require("bcryptjs");
const { createUser, findUserByName } = require("../models/userModel");
const generateToken = require("../utils/generateToken");

// Register
exports.registerUser = async (req, res) => {
    try {
        const { name, password } = req.body;

        const results = await findUserByName(name);
        if (results.length > 0) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await createUser({ name, password: hashedPassword });

        res.status(201).json({
            message: "User Registered",
            token: generateToken(result.insertId)
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Login
exports.loginUser =  async (req, res) => {
    try {
        const { name, password } = req.body;
        

        const results = await findUserByName(name);

        
        if (results.length === 0) {
            return res.status(400).json({ message: "User not found" });
        }

        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        res.json({
            message: "Login Successful",
            token: generateToken(user.id)
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

