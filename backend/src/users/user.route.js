const express = require('express');
const User = require('./user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const verifyAdminToken = require('../middleware/verifyAdminToken');

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET_KEY;

// admin login
router.post("/admin", async (req, res) => {
    const { username, password } = req.body;

    const envAdminUsername = process.env.ADMIN_USERNAME;
    const envAdminPassword = process.env.ADMIN_PASSWORD;

    // Env-based admin credentials (configured in .env)
    if (envAdminUsername && envAdminPassword) {
        if (username === envAdminUsername && password === envAdminPassword) {
            const token = jwt.sign(
                { username: envAdminUsername, role: 'admin' },
                JWT_SECRET,
                { expiresIn: "1h" }
            );
            return res.status(200).json({
                message: "Authentication successful",
                token: token,
                user: { username: envAdminUsername, role: 'admin' },
            });
        }
        return res.status(401).send({ message: "Invalid credentials!" });
    }

    // Fallback: admin stored in MongoDB
    try {
        const admin = await User.findOne({ username });
        if (!admin) {
            return res.status(404).send({ message: "Admin not found!" });
        }
        if (admin.role !== 'admin') {
            return res.status(403).send({ message: "You are not authorized as admin!" });
        }
        const isPasswordValid = await bcrypt.compare(password, admin.password);
        if (!isPasswordValid) {
            return res.status(401).send({ message: "Invalid password!" });
        }

        const token = jwt.sign(
            { id: admin._id, username: admin.username, role: admin.role },
            JWT_SECRET,
            { expiresIn: "1h" }
        );

        return res.status(200).json({
            message: "Authentication successful",
            token: token,
            user: {
                username: admin.username,
                role: admin.role,
            }
        });

    } catch (error) {
        console.error("Failed to login as admin", error);
        res.status(401).send({ message: "Failed to login as admin" });
    }
});

// register / upsert a customer (called from the frontend after Firebase auth)
router.post("/register", async (req, res) => {
    const { email, name, photo } = req.body;
    try {
        if (!email) {
            return res.status(400).send({ message: "Email is required" });
        }
        let user = await User.findOne({ email });
        if (user) {
            if (name) user.name = name;
            if (photo) user.photo = photo;
            await user.save();
            return res.status(200).json({ message: "User updated", user });
        }
        user = new User({
            email,
            name: name || email.split("@")[0],
            photo: photo || "",
            role: "user",
            password: require('crypto').randomBytes(16).toString('hex'),
        });
        await user.save();
        res.status(201).json({ message: "User registered", user });
    } catch (error) {
        console.error("Failed to register user", error);
        res.status(500).send({ message: "Failed to register user" });
    }
});

// admin: get all customers
router.get("/customers", verifyAdminToken, async (req, res) => {
    try {
        const customers = await User.find({ role: "user" }).select("-password").sort({ createdAt: -1 });
        res.status(200).json(customers);
    } catch (error) {
        console.error("Failed to fetch customers", error);
        res.status(500).send({ message: "Failed to fetch customers" });
    }
});

// admin: delete a customer
router.delete("/customers/:id", verifyAdminToken, async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await User.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).send({ message: "Customer not found" });
        }
        res.status(200).json({ message: "Customer deleted", user: deleted });
    } catch (error) {
        console.error("Failed to delete customer", error);
        res.status(500).send({ message: "Failed to delete customer" });
    }
});

module.exports = router;
