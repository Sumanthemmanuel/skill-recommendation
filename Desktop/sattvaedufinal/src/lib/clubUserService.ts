/**
 * Club User Service
 * 
 * API operations for the club management system via Node.js backend.
 * Manages user lifecycle: registration → pending → approval → active.
 */

import {
    type Role,
    type UserStatus,
    ROLES,
    USER_STATUSES,
} from './rbac';

// ─── Types ──────────────────────────────────────────────────────────────────

export interface ClubUser {
    id: string; // MongoDB _id
    name: string;
    email: string;
    role: Role;
    status: UserStatus;
    college?: string;
    phone?: string;
    fatherName?: string;
    motherName?: string;
    address?: string;
    regNo?: string;
    createdAt: string; // ISO String from backend
    approvedBy?: string;
    approvedAt?: string;
    rejectedReason?: string;
    rejectedBy?: string;
    rejectedAt?: string;
    roleChangedBy?: string;
    roleChangedAt?: string;
    previousRole?: Role;
}

export interface UserStats {
    total: number;
    byStatus: Record<UserStatus, number>;
    byRole: Record<Role, number>;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || `${window.location.origin}/api`;

// Helper to get auth headers
const getAuthHeaders = () => {
    const token = localStorage.getItem('sattva-auth-token');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
};

// ─── Create ─────────────────────────────────────────────────────────────────

/**
 * Register a new club user.
 * (This is now handled by the auth service /register route)
 */
export async function createClubUser(data: {
    name: string;
    email: string;
    password?: string;
    college?: string;
}): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to register');
    }
}

// ─── Read ───────────────────────────────────────────────────────────────────

/**
 * Get all pending users (awaiting approval).
 */
export async function getPendingUsers(): Promise<ClubUser[]> {
    const response = await fetch(`${API_BASE_URL}/admin/pending-users`, {
        headers: getAuthHeaders()
    });

    if (!response.ok) throw new Error('Failed to fetch pending users');
    const data = await response.json();
    return data.map((u: any) => ({ ...u, id: u._id }));
}

/**
 * Get all users.
 */
export async function getAllUsers(): Promise<ClubUser[]> {
    const response = await fetch(`${API_BASE_URL}/admin/all-users`, {
        headers: getAuthHeaders()
    });

    if (!response.ok) throw new Error('Failed to fetch all users');
    const data = await response.json();
    return data.map((u: any) => ({ ...u, id: u._id }));
}

/**
 * Subscribe to pending users (Polling fallback for real-time).
 */
export function subscribeToPendingUsers(
    callback: (users: ClubUser[]) => void
): () => void {
    const fetchUsers = async () => {
        try {
            const users = await getPendingUsers();
            callback(users);
        } catch (e) {
            console.error(e);
        }
    };

    fetchUsers();
    const interval = setInterval(fetchUsers, 10000); // Poll every 10 seconds
    return () => clearInterval(interval);
}

/**
 * Subscribe to all users (Polling fallback for real-time).
 */
export function subscribeToAllUsers(
    callback: (users: ClubUser[]) => void
): () => void {
    const fetchUsers = async () => {
        try {
            const users = await getAllUsers();
            callback(users);
        } catch (e) {
            console.error(e);
        }
    };

    fetchUsers();
    const interval = setInterval(fetchUsers, 10000);
    return () => clearInterval(interval);
}

// ─── Update ─────────────────────────────────────────────────────────────────

/**
 * Approve a pending user.
 */
export async function approveUser(userId: string, _adminId?: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/admin/approve-user/${userId}`, {
        method: 'PUT',
        headers: getAuthHeaders()
    });

    if (!response.ok) throw new Error('Failed to approve user');
}

/**
 * Reject a pending user.
 */
export async function rejectUser(
    userId: string,
    _adminId?: string,
    reason?: string
): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/admin/reject-user/${userId}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({ reason })
    });

    if (!response.ok) throw new Error('Failed to reject user');
}

// ─── Stats ──────────────────────────────────────────────────────────────────

/**
 * Get user counts by status.
 */
export async function getUserStats(): Promise<UserStats> {
    const response = await fetch(`${API_BASE_URL}/admin/stats`, {
        headers: getAuthHeaders()
    });

    if (!response.ok) throw new Error('Failed to fetch stats');
    return await response.json();
}
