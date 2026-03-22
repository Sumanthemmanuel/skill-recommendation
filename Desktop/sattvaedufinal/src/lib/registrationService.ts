/**
 * Registration Service (Institutional)
 * 
 * API operations for institutional registrations via Node.js backend.
 * Manages the multi-step registration flow and approvals.
 */

export interface RegistrationDraft {
    id: string;
    step: number;
    institution?: {
        name: string;
        type: string;
        location?: string;
    };
    lead?: {
        name: string;
        branch: string;
        uid: string;
    };
    coordinator?: {
        name: string;
        department: string;
    };
    whySattva?: string;
    status:
    | 'draft'
    | 'pending_captain'
    | 'pending_club_lead'
    | 'pending_legal_lead'
    | 'pending_cultural_lead'
    | 'approved'
    | 'rejected';
    completed: boolean;
    finalizedAt?: string;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || `${window.location.origin}/api/registration`;

const getAuthHeaders = () => {
    const token = localStorage.getItem('sattva-auth-token');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
};

/**
 * Checks for existing registrations from the same institution.
 */
export async function checkExistingRegistration(institutionName: string): Promise<{ exists: boolean; expiresAt?: Date }> {
    try {
        const response = await fetch(`${API_BASE_URL}/check-existing/${encodeURIComponent(institutionName)}`);
        if (!response.ok) return { exists: false };
        const data = await response.json();
        if (data.exists) {
            return { exists: true, expiresAt: new Date(data.expiresAt) };
        }
        return { exists: false };
    } catch (e) {
        console.error(e);
        return { exists: false };
    }
}

/**
 * Syncs a registration draft to the backend.
 */
export async function syncRegistrationDraft(
    draftId: string,
    step: number,
    data: Partial<RegistrationDraft>
): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/sync`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draftId, step, data })
    });

    if (!response.ok) throw new Error('Failed to sync draft');
}

/**
 * Finalizes a registration.
 */
export async function finalizeRegistration(draftId: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/finalize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draftId })
    });

    if (!response.ok) throw new Error('Failed to finalize registration');
}

/**
 * Updates approval status for a specific lead.
 */
export async function updateApprovalStatus(
    registrationId: string,
    leadType: 'captain' | 'clubLead' | 'legalLead' | 'culturalLead',
    status: 'approved' | 'rejected',
    comment?: string
): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/approve/${registrationId}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({ leadType, status, comment })
    });

    if (!response.ok) throw new Error('Failed to update approval status');
}
