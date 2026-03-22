import express from 'express';
import User from '../models/User.js';
import { auth, authorize } from '../middleware/auth.js';
const router = new express.Router();

// Get all pending users
router.get('/pending-users', auth, authorize(['ADMIN', 'SUPER_ADMIN']), async (req, res) => {
    try {
        const users = await User.find({ status: 'PENDING' }).sort({ createdAt: -1 });
        res.send(users);
    } catch (e) {
        res.status(500).send();
    }
});

// Get all users
router.get('/all-users', auth, authorize(['ADMIN', 'SUPER_ADMIN']), async (req, res) => {
    try {
        const users = await User.find({}).sort({ createdAt: -1 });
        res.send(users);
    } catch (e) {
        res.status(500).send();
    }
});

// Approve user
router.put('/approve-user/:id', auth, authorize(['ADMIN', 'SUPER_ADMIN']), async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).send();
        }

        user.status = 'ACTIVE';
        user.approvedBy = req.user._id;
        user.approvedAt = new Date();
        await user.save();

        res.send(user);
    } catch (e) {
        res.status(400).send(e);
    }
});

// Reject user
router.put('/reject-user/:id', auth, authorize(['ADMIN', 'SUPER_ADMIN']), async (req, res) => {
    try {
        const { reason } = req.body;
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).send();
        }

        user.status = 'REJECTED';
        user.rejectedReason = reason || '';
        user.rejectedBy = req.user._id;
        user.rejectedAt = new Date();
        await user.save();

        res.send(user);
    } catch (e) {
        res.status(400).send(e);
    }
});

// Get stats
router.get('/stats', auth, authorize(['ADMIN', 'SUPER_ADMIN']), async (req, res) => {
    try {
        const total = await User.countDocuments({});
        const pending = await User.countDocuments({ status: 'PENDING' });
        const active = await User.countDocuments({ status: 'ACTIVE' });
        const rejected = await User.countDocuments({ status: 'REJECTED' });
        const suspended = await User.countDocuments({ status: 'SUSPENDED' });

        const roles = ['SUPER_ADMIN', 'ADMIN', 'CLUB_LEAD', 'FACILITATOR', 'CREATIVE_HEAD', 'OUTREACH', 'FACULTY', 'MEMBER'];
        const byRole = {};
        for (const role of roles) {
            byRole[role] = await User.countDocuments({ role });
        }

        res.send({ 
            total, 
            byStatus: { PENDING: pending, ACTIVE: active, REJECTED: rejected, SUSPENDED: suspended },
            byRole
        });
    } catch (e) {
        res.status(500).send();
    }
});

export default router;
