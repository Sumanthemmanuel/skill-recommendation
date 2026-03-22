/**
 * Role-Based Access Control (RBAC) System
 * 
 * Central definitions for roles, permissions, and access control helpers.
 * Roles are stored in Firestore (not hardcoded per-user) for scalability.
 */

// ─── Role Definitions ───────────────────────────────────────────────────────

export const ROLES = {
    SUPER_ADMIN: 'SUPER_ADMIN',
    ADMIN: 'ADMIN',
    CLUB_LEAD: 'CLUB_LEAD',
    FACILITATOR: 'FACILITATOR',
    CREATIVE_HEAD: 'CREATIVE_HEAD',
    OUTREACH: 'OUTREACH',
    FACULTY: 'FACULTY',
    MEMBER: 'MEMBER',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

// ─── User Status Definitions ────────────────────────────────────────────────

export const USER_STATUSES = {
    PENDING: 'PENDING',
    ACTIVE: 'ACTIVE',
    REJECTED: 'REJECTED',
    SUSPENDED: 'SUSPENDED',
} as const;

export type UserStatus = (typeof USER_STATUSES)[keyof typeof USER_STATUSES];

// ─── Permissions ────────────────────────────────────────────────────────────

export const PERMISSIONS = {
    // Admin
    MANAGE_USERS: 'manage_users',
    APPROVE_REGISTRATIONS: 'approve_registrations',
    MANAGE_ROLES: 'manage_roles',
    VIEW_ADMIN_DASHBOARD: 'view_admin_dashboard',
    VIEW_ALL_REPORTS: 'view_all_reports',

    // Club Lead
    MANAGE_CLUB: 'manage_club',
    CREATE_SESSIONS: 'create_sessions',
    VIEW_CLUB_MEMBERS: 'view_club_members',

    // Facilitator
    CONDUCT_SESSIONS: 'conduct_sessions',
    VIEW_SESSION_REPORTS: 'view_session_reports',

    // Creative Head
    MANAGE_CONTENT: 'manage_content',
    CREATE_CONTENT: 'create_content',

    // Outreach
    MANAGE_OUTREACH: 'manage_outreach',
    VIEW_OUTREACH_REPORTS: 'view_outreach_reports',

    // Faculty
    VIEW_REPORTS: 'view_reports',
    MENTOR_CLUBS: 'mentor_clubs',

    // Member
    VIEW_DASHBOARD: 'view_dashboard',
    TAKE_ASSESSMENT: 'take_assessment',
    VIEW_PROFILE: 'view_profile',
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

// ─── Role → Permissions Map ─────────────────────────────────────────────────

const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
    SUPER_ADMIN: Object.values(PERMISSIONS), // All permissions
    ADMIN: [
        PERMISSIONS.MANAGE_USERS,
        PERMISSIONS.APPROVE_REGISTRATIONS,
        PERMISSIONS.VIEW_ADMIN_DASHBOARD,
        PERMISSIONS.VIEW_ALL_REPORTS,
        PERMISSIONS.VIEW_CLUB_MEMBERS,
        PERMISSIONS.VIEW_DASHBOARD,
        PERMISSIONS.TAKE_ASSESSMENT,
        PERMISSIONS.VIEW_PROFILE,
    ],
    CLUB_LEAD: [
        PERMISSIONS.MANAGE_CLUB,
        PERMISSIONS.CREATE_SESSIONS,
        PERMISSIONS.VIEW_CLUB_MEMBERS,
        PERMISSIONS.VIEW_SESSION_REPORTS,
        PERMISSIONS.VIEW_DASHBOARD,
        PERMISSIONS.TAKE_ASSESSMENT,
        PERMISSIONS.VIEW_PROFILE,
    ],
    FACILITATOR: [
        PERMISSIONS.CONDUCT_SESSIONS,
        PERMISSIONS.VIEW_SESSION_REPORTS,
        PERMISSIONS.VIEW_DASHBOARD,
        PERMISSIONS.TAKE_ASSESSMENT,
        PERMISSIONS.VIEW_PROFILE,
    ],
    CREATIVE_HEAD: [
        PERMISSIONS.MANAGE_CONTENT,
        PERMISSIONS.CREATE_CONTENT,
        PERMISSIONS.VIEW_DASHBOARD,
        PERMISSIONS.TAKE_ASSESSMENT,
        PERMISSIONS.VIEW_PROFILE,
    ],
    OUTREACH: [
        PERMISSIONS.MANAGE_OUTREACH,
        PERMISSIONS.VIEW_OUTREACH_REPORTS,
        PERMISSIONS.VIEW_DASHBOARD,
        PERMISSIONS.TAKE_ASSESSMENT,
        PERMISSIONS.VIEW_PROFILE,
    ],
    FACULTY: [
        PERMISSIONS.VIEW_REPORTS,
        PERMISSIONS.MENTOR_CLUBS,
        PERMISSIONS.VIEW_DASHBOARD,
        PERMISSIONS.VIEW_PROFILE,
    ],
    MEMBER: [
        PERMISSIONS.VIEW_DASHBOARD,
        PERMISSIONS.TAKE_ASSESSMENT,
        PERMISSIONS.VIEW_PROFILE,
    ],
};

// ─── Role Metadata ──────────────────────────────────────────────────────────

interface RoleMeta {
    label: string;
    description: string;
    emoji: string;
    color: string;       // Tailwind gradient or hex
    level: number;       // Hierarchy level (1 = highest)
}

export const ROLE_META: Record<Role, RoleMeta> = {
    SUPER_ADMIN: {
        label: 'Super Admin',
        description: 'Full system control and oversight',
        emoji: '👑',
        color: 'from-amber-500 to-yellow-600',
        level: 1,
    },
    ADMIN: {
        label: 'Admin',
        description: 'User management and approval authority',
        emoji: '🛡️',
        color: 'from-violet-500 to-purple-600',
        level: 2,
    },
    CLUB_LEAD: {
        label: 'Club Lead',
        description: 'Manages club operations and sessions',
        emoji: '🎯',
        color: 'from-blue-500 to-indigo-600',
        level: 3,
    },
    FACILITATOR: {
        label: 'Wellness Facilitator',
        description: 'Conducts wellness sessions and activities',
        emoji: '🧘',
        color: 'from-teal-500 to-cyan-600',
        level: 3,
    },
    CREATIVE_HEAD: {
        label: 'Creative Head',
        description: 'Manages content creation and design',
        emoji: '🎨',
        color: 'from-pink-500 to-rose-600',
        level: 3,
    },
    OUTREACH: {
        label: 'Outreach Coordinator',
        description: 'Community outreach and partnerships',
        emoji: '📢',
        color: 'from-orange-500 to-amber-600',
        level: 3,
    },
    FACULTY: {
        label: 'Faculty Mentor',
        description: 'Academic guidance and mentorship',
        emoji: '👨‍🏫',
        color: 'from-emerald-500 to-green-600',
        level: 4,
    },
    MEMBER: {
        label: 'Member',
        description: 'Club member with basic access',
        emoji: '👤',
        color: 'from-slate-500 to-gray-600',
        level: 5,
    },
};

// ─── Status Metadata ────────────────────────────────────────────────────────

interface StatusMeta {
    label: string;
    color: string;
    bgColor: string;
    icon: string;
}

export const STATUS_META: Record<UserStatus, StatusMeta> = {
    PENDING: {
        label: 'Pending Approval',
        color: 'text-amber-400',
        bgColor: 'bg-amber-500/20',
        icon: '⏳',
    },
    ACTIVE: {
        label: 'Active',
        color: 'text-emerald-400',
        bgColor: 'bg-emerald-500/20',
        icon: '✅',
    },
    REJECTED: {
        label: 'Rejected',
        color: 'text-red-400',
        bgColor: 'bg-red-500/20',
        icon: '❌',
    },
    SUSPENDED: {
        label: 'Suspended',
        color: 'text-gray-400',
        bgColor: 'bg-gray-500/20',
        icon: '🚫',
    },
};

// ─── Super Admin Email ──────────────────────────────────────────────────────

export const SUPER_ADMIN_EMAIL = 'sumanthemmanuel2006@gmail.com';

// Admin emails (the 7 admin members + super admin)
// Add admin member emails here as they are confirmed
export const ADMIN_EMAILS: string[] = [
    SUPER_ADMIN_EMAIL,
    // Add the 7 admin member emails below:
    // 'admin1@example.com',
    // 'admin2@example.com',
];

// ─── Helper Functions ───────────────────────────────────────────────────────

/**
 * Check if a role has a specific permission.
 */
export function hasPermission(role: Role, permission: Permission): boolean {
    return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

/**
 * Check if a role can access admin routes.
 */
export function isAdminRole(role: Role): boolean {
    return role === ROLES.SUPER_ADMIN || role === ROLES.ADMIN;
}

/**
 * Check if a role has higher or equal authority than another.
 */
export function hasAuthority(role: Role, targetRole: Role): boolean {
    return ROLE_META[role].level <= ROLE_META[targetRole].level;
}

/**
 * Get the display label for a role.
 */
export function getRoleLabel(role: Role): string {
    return ROLE_META[role]?.label ?? role;
}

/**
 * Get the display label for a status.
 */
export function getStatusLabel(status: UserStatus): string {
    return STATUS_META[status]?.label ?? status;
}

/**
 * Determine the default role for a new user based on their email.
 */
export function getDefaultRole(email: string): Role {
    const lower = email.toLowerCase().trim();
    if (lower === SUPER_ADMIN_EMAIL) return ROLES.SUPER_ADMIN;
    if (ADMIN_EMAILS.includes(lower)) return ROLES.ADMIN;
    return ROLES.MEMBER;
}

/**
 * Determine the default status for a new user based on their role.
 * Admins and super admins are auto-approved.
 */
export function getDefaultStatus(role: Role): UserStatus {
    if (role === ROLES.SUPER_ADMIN || role === ROLES.ADMIN) {
        return USER_STATUSES.ACTIVE;
    }
    return USER_STATUSES.PENDING;
}

/**
 * Check if a route path is accessible to a given role.
 */
export function canAccessRoute(role: Role, path: string): boolean {
    // Admin routes
    if (path.startsWith('/admin')) {
        if (path === '/admin/roles') return role === ROLES.SUPER_ADMIN;
        return isAdminRole(role);
    }
    return true;
}

/**
 * Get all roles that a given role can assign to others.
 * Super admins can assign any role. Admins can assign up to CLUB_LEAD level.
 */
export function getAssignableRoles(role: Role): Role[] {
    if (role === ROLES.SUPER_ADMIN) {
        return Object.values(ROLES);
    }
    if (role === ROLES.ADMIN) {
        return [ROLES.CLUB_LEAD, ROLES.FACILITATOR, ROLES.CREATIVE_HEAD, ROLES.OUTREACH, ROLES.FACULTY, ROLES.MEMBER];
    }
    return [];
}
