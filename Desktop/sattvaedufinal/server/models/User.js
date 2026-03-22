import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { 
        type: String, 
        enum: ['SUPER_ADMIN', 'ADMIN', 'CLUB_LEAD', 'FACILITATOR', 'CREATIVE_HEAD', 'OUTREACH', 'FACULTY', 'MEMBER'], 
        default: 'MEMBER' 
    },
    status: { 
        type: String, 
        enum: ['PENDING', 'ACTIVE', 'REJECTED', 'SUSPENDED'], 
        default: 'PENDING' 
    },
    college: { type: String, default: '' },
    phone: { type: String, default: '' },
    fatherName: { type: String, default: '' },
    motherName: { type: String, default: '' },
    address: { type: String, default: '' },
    regNo: { type: String, default: '' },
    createdAt: { type: Date, default: Date.now },
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    approvedAt: { type: Date },
    rejectedReason: { type: String, default: '' },
    rejectedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rejectedAt: { type: Date },
    roleChangedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    roleChangedAt: { type: Date },
    previousRole: { type: String }
});

export default mongoose.model('User', userSchema);
