import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true }, // Draft ID
    step: { type: Number, default: 1 },
    institution: {
        name: { type: String, default: '' },
        type: { type: String, default: '' },
        location: { type: String, default: '' }
    },
    lead: {
        name: { type: String, default: '' },
        branch: { type: String, default: '' },
        uid: { type: String, default: '' }
    },
    coordinator: {
        name: { type: String, default: '' },
        department: { type: String, default: '' }
    },
    whySattva: { type: String, default: '' },
    status: {
        type: String,
        enum: ['draft', 'pending_captain', 'pending_club_lead', 'pending_legal_lead', 'pending_cultural_lead', 'approved', 'rejected'],
        default: 'draft'
    },
    approvals: {
        captain: { status: String, timestamp: Date, comment: String },
        clubLead: { status: String, timestamp: Date, comment: String },
        legalLead: { status: String, timestamp: Date, comment: String },
        culturalLead: { status: String, timestamp: Date, comment: String }
    },
    audit: {
        userAgent: String,
        platform: String,
        lastUpdated: { type: Date, default: Date.now }
    },
    completed: { type: Boolean, default: false },
    finalizedAt: { type: Date }
});

export default mongoose.model('Registration', registrationSchema);
