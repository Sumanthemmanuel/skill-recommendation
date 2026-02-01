// Team Credentials for Sattva Edu Competency Assessment
// 5 team members - one credential per member

export interface TeamMember {
    username: string;
    password: string;
    name: string;  // For reference only, not used in auth
    hasCompleted: boolean;
}

// Team member credentials
export const TEAM_CREDENTIALS: TeamMember[] = [
    { username: 'lead_sumanth', password: 'SattvaLeader@2026', name: 'Sumanth Emmanuel', hasCompleted: false },
    { username: 'outreach_doddana', password: 'SattvaOutreach@2026', name: 'Doddana Gouda Bavital', hasCompleted: false },
    { username: 'research_sumant', password: 'SattvaResearch@2026', name: 'Sumant Nilavani', hasCompleted: false },
    { username: 'legal_sunil', password: 'SattvaLegal@2026', name: 'Sunilkumar S Danawade', hasCompleted: false },
    { username: 'cultural_raj', password: 'SattvaCultural@2026', name: 'Rajkumar', hasCompleted: false },
];

// Validate credentials
export function validateCredentials(username: string, password: string): TeamMember | null {
    const member = TEAM_CREDENTIALS.find(
        (m) => m.username === username && m.password === password
    );
    return member || null;
}

// Check if username exists
export function isValidUsername(username: string): boolean {
    return TEAM_CREDENTIALS.some((m) => m.username === username);
}
