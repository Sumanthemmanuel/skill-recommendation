import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/User.js';

const router = new express.Router();

// Register
router.post('/register', async (req, res) => {
    try {
        const { email, password, name, college } = req.body;

        // Check if database is connected
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).send({ error: 'Database is currently unavailable. Please check your MONGODB_URI.' });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).send({ error: 'Email already in use.' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 8);

        const user = new User({
            name,
            email,
            password: hashedPassword,
            college,
            status: 'PENDING'
        });

        await user.save();
        res.status(201).send({ message: 'Registration successful. Waiting for admin approval.' });
    } catch (e) {
        console.error('Registration error:', e);
        res.status(400).send({ error: e.message || 'An error occurred during registration.' });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if database is connected
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).send({ error: 'Database is currently unavailable.' });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).send({ error: 'Invalid login credentials.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).send({ error: 'Invalid login credentials.' });
        }

        if (user.status === 'PENDING') {
            return res.status(403).send({ error: 'Account pending approval. Please wait for an admin to approve your request.' });
        }

        if (user.status === 'REJECTED' || user.status === 'SUSPENDED') {
            return res.status(403).send({ error: `Account ${user.status.toLowerCase()}.` });
        }

        const token = jwt.sign({ _id: user._id.toString() }, process.env.JWT_SECRET);
        res.send({ user, token });
    } catch (e) {
        console.error('Login error:', e);
        res.status(500).send({ error: 'Internal server error.' });
    }
});

export default router;
