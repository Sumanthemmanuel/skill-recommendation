import express from 'express';
import Registration from '../models/Registration.js';
import { auth, authorize } from '../middleware/auth.js';
const router = new express.Router();

// Check existing registration (within 3 days)
router.get('/check-existing/:name', async (req, res) => {
    try {
        const threeDaysAgo = new Date();
        threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);

        const latest = await Registration.findOne({
            'institution.name': req.params.name,
            completed: true,
            finalizedAt: { $gt: threeDaysAgo }
        }).sort({ finalizedAt: -1 });

        if (latest) {
            const expiresAt = new Date(latest.finalizedAt);
            expiresAt.setDate(expiresAt.getDate() + 3);
            return res.send({ exists: true, expiresAt });
        }

        res.send({ exists: false });
    } catch (e) {
        res.status(500).send();
    }
});

// Sync draft
router.post('/sync', async (req, res) => {
    try {
        const { draftId, step, data } = req.body;
        if (!draftId) return res.status(400).send({ error: 'draftId is required' });

        const updateData = {
            step,
            id: draftId,
            'audit.lastUpdated': new Date(),
            'audit.userAgent': req.headers['user-agent'],
        };

        // Flatten nested data fields into dot-notation for safe partial updates
        if (data?.institution) {
            if (data.institution.name !== undefined) updateData['institution.name'] = data.institution.name;
            if (data.institution.type !== undefined) updateData['institution.type'] = data.institution.type;
            if (data.institution.location !== undefined) updateData['institution.location'] = data.institution.location;
        }
        if (data?.lead) {
            if (data.lead.name !== undefined) updateData['lead.name'] = data.lead.name;
            if (data.lead.branch !== undefined) updateData['lead.branch'] = data.lead.branch;
            if (data.lead.uid !== undefined) updateData['lead.uid'] = data.lead.uid;
        }
        if (data?.coordinator) {
            if (data.coordinator.name !== undefined) updateData['coordinator.name'] = data.coordinator.name;
            if (data.coordinator.department !== undefined) updateData['coordinator.department'] = data.coordinator.department;
        }
        if (data?.whySattva !== undefined) updateData.whySattva = data.whySattva;
        if (data?.completed !== undefined) updateData.completed = data.completed;
        if (data?.status !== undefined) updateData.status = data.status;

        const registration = await Registration.findOneAndUpdate(
            { id: draftId },
            { $set: updateData },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );
        res.send(registration);
    } catch (e) {
        console.error('Sync error:', e);
        res.status(400).send({ error: e.message });
    }
});

// Finalize
router.post('/finalize', async (req, res) => {
    try {
        const { draftId } = req.body;
        const registration = await Registration.findOneAndUpdate(
            { id: draftId },
            {
                completed: true,
                status: 'pending_captain',
                finalizedAt: new Date(),
                'audit.lastUpdated': new Date()
            },
            { new: true }
        );
        if (!registration) return res.status(404).send();
        res.send(registration);
    } catch (e) {
        res.status(400).send(e);
    }
});

// Update approval status
router.put('/approve/:id', auth, authorize(['ADMIN', 'SUPER_ADMIN']), async (req, res) => {
    try {
        const { leadType, status, comment } = req.body;
        const registration = await Registration.findOne({ id: req.params.id });

        if (!registration) return res.status(404).send();

        let nextStatus = registration.status;

        if (status === 'rejected') {
            nextStatus = 'rejected';
        } else {
            // Status progression chain
            switch (leadType) {
                case 'captain': nextStatus = 'pending_club_lead'; break;
                case 'clubLead': nextStatus = 'pending_legal_lead'; break;
                case 'legalLead': nextStatus = 'pending_cultural_lead'; break;
                case 'culturalLead': nextStatus = 'approved'; break;
            }
        }

        registration.status = nextStatus;
        registration.approvals[leadType] = {
            status,
            comment: comment || '',
            timestamp: new Date()
        };

        await registration.save();
        res.send(registration);
    } catch (e) {
        res.status(400).send(e);
    }
});

export default router;
