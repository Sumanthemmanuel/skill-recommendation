// Team Assessment Questions - Sattva Edu Team Competency Assessment
// Questions tailored for mental health education organization roles

export interface TeamQuestion {
    id: number;
    section: 'A' | 'B' | 'C' | 'D';
    sectionName: string;
    text: string;
    options: { id: string; text: string; value: number }[];
    correctAnswer: string;
}

export const SECTION_NAMES = {
    A: 'Leadership & Strategy',
    B: 'Research & Evidence-Based Practice',
    C: 'Outreach & Community Building',
    D: 'Legal & Cultural Sensitivity',
};

export const SECTION_MAX_SCORES = {
    A: 6,
    B: 6,
    C: 7,
    D: 6,
};

export const TEAM_QUESTIONS: TeamQuestion[] = [
    // Section A: Leadership & Strategy (6 questions)
    {
        id: 1,
        section: 'A',
        sectionName: SECTION_NAMES.A,
        text: 'Your team is overwhelmed with multiple school outreach requests. What is your priority?',
        options: [
            { id: 'A', text: 'Accept all requests to maximize reach.', value: 0 },
            { id: 'B', text: 'Prioritize schools with the highest student need based on available data, and set clear timelines for others.', value: 1 },
            { id: 'C', text: 'Decline all new requests until current work is done.', value: 0 },
            { id: 'D', text: 'Let each team member decide which requests to handle.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 2,
        section: 'A',
        sectionName: SECTION_NAMES.A,
        text: 'A team member consistently misses deadlines but produces excellent quality work. How do you handle this?',
        options: [
            { id: 'A', text: 'Replace them with someone more punctual.', value: 0 },
            { id: 'B', text: 'Have a private conversation to understand obstacles and adjust timelines or responsibilities accordingly.', value: 1 },
            { id: 'C', text: 'Publicly criticize them in team meetings.', value: 0 },
            { id: 'D', text: 'Ignore the issue as quality matters more.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 3,
        section: 'A',
        sectionName: SECTION_NAMES.A,
        text: 'When presenting Sattva to potential partner schools, what is the most effective approach?',
        options: [
            { id: 'A', text: 'Focus on technical features of the assessment platform.', value: 0 },
            { id: 'B', text: 'Lead with student impact stories and how Sattva addresses their specific mental health challenges.', value: 1 },
            { id: 'C', text: 'Emphasize that the service is free.', value: 0 },
            { id: 'D', text: 'Show competitor comparisons.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 4,
        section: 'A',
        sectionName: SECTION_NAMES.A,
        text: 'There is a disagreement between Research and Outreach about assessment methodology. How do you resolve it?',
        options: [
            { id: 'A', text: 'Let them argue until one convinces the other.', value: 0 },
            { id: 'B', text: 'Facilitate a meeting to understand both perspectives, then make a decision based on student benefit and evidence.', value: 1 },
            { id: 'C', text: 'Always side with Research as they know the science.', value: 0 },
            { id: 'D', text: 'Delegate the decision to an external consultant.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 5,
        section: 'A',
        sectionName: SECTION_NAMES.A,
        text: 'What is the most important trait for a mental health organization leader?',
        options: [
            { id: 'A', text: 'Technical expertise in psychology.', value: 0 },
            { id: 'B', text: 'Empathy combined with the ability to make difficult decisions for the greater good.', value: 1 },
            { id: 'C', text: 'Charisma and public speaking skills.', value: 0 },
            { id: 'D', text: 'Extensive industry connections.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 6,
        section: 'A',
        sectionName: SECTION_NAMES.A,
        text: 'When setting goals for the quarter, what approach is best?',
        options: [
            { id: 'A', text: 'Set ambitious goals that push everyone to their limits.', value: 0 },
            { id: 'B', text: 'Set SMART goals collaboratively with the team, balancing ambition with realistic capacity.', value: 1 },
            { id: 'C', text: 'Let each department set their own independent goals.', value: 0 },
            { id: 'D', text: 'Copy goals from similar organizations.', value: 0 },
        ],
        correctAnswer: 'B',
    },

    // Section B: Research & Evidence-Based Practice (6 questions)
    {
        id: 7,
        section: 'B',
        sectionName: SECTION_NAMES.B,
        text: 'A new mental health screening tool claims 95% accuracy. What should you check first?',
        options: [
            { id: 'A', text: 'The price of the tool.', value: 0 },
            { id: 'B', text: 'The validation studies, sample population, and whether it has been tested on Indian student populations.', value: 1 },
            { id: 'C', text: 'Testimonials from other organizations.', value: 0 },
            { id: 'D', text: 'The visual design of the tool.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 8,
        section: 'B',
        sectionName: SECTION_NAMES.B,
        text: 'When analyzing assessment data, you find concerning patterns in rural schools. What is your first step?',
        options: [
            { id: 'A', text: 'Immediately publish the findings to raise awareness.', value: 0 },
            { id: 'B', text: 'Cross-validate the data, check for confounding variables, and consult with cultural experts before drawing conclusions.', value: 1 },
            { id: 'C', text: 'Ignore the outliers as they might be errors.', value: 0 },
            { id: 'D', text: 'Share raw data with school administrators.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 9,
        section: 'B',
        sectionName: SECTION_NAMES.B,
        text: 'A student\'s assessment indicates high anxiety. What is the ethical response?',
        options: [
            { id: 'A', text: 'Diagnose the student immediately.', value: 0 },
            { id: 'B', text: 'Provide supportive resources and recommend follow-up with a qualified mental health professional.', value: 1 },
            { id: 'C', text: 'Share the result with teachers for monitoring.', value: 0 },
            { id: 'D', text: 'Contact the parents immediately without student consent.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 10,
        section: 'B',
        sectionName: SECTION_NAMES.B,
        text: 'What distinguishes a well-designed mental health assessment from a poor one?',
        options: [
            { id: 'A', text: 'Length of the questionnaire.', value: 0 },
            { id: 'B', text: 'Validity, reliability, cultural appropriateness, and clear scoring methodology.', value: 1 },
            { id: 'C', text: 'Attractive graphics and animations.', value: 0 },
            { id: 'D', text: 'Number of languages available.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 11,
        section: 'B',
        sectionName: SECTION_NAMES.B,
        text: 'How should assessment questions be framed for adolescent students?',
        options: [
            { id: 'A', text: 'Use clinical terminology to be precise.', value: 0 },
            { id: 'B', text: 'Use age-appropriate, non-judgmental language that students can relate to without stigma.', value: 1 },
            { id: 'C', text: 'Use very simple language as if speaking to children.', value: 0 },
            { id: 'D', text: 'Translate questions directly from Western assessment tools.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 12,
        section: 'B',
        sectionName: SECTION_NAMES.B,
        text: 'When updating your assessment methodology, who should be consulted?',
        options: [
            { id: 'A', text: 'Only clinical psychologists.', value: 0 },
            { id: 'B', text: 'A diverse panel including mental health experts, educators, cultural advisors, and student representatives.', value: 1 },
            { id: 'C', text: 'Only the internal team to maintain control.', value: 0 },
            { id: 'D', text: 'Government education officials.', value: 0 },
        ],
        correctAnswer: 'B',
    },

    // Section C: Outreach & Community Building (7 questions)
    {
        id: 13,
        section: 'C',
        sectionName: SECTION_NAMES.C,
        text: 'A school principal is skeptical about mental health initiatives. How do you approach them?',
        options: [
            { id: 'A', text: 'Push harder with statistics until they agree.', value: 0 },
            { id: 'B', text: 'Listen to their concerns first, address them empathetically, and offer a small pilot program to demonstrate value.', value: 1 },
            { id: 'C', text: 'Move on to more receptive schools.', value: 0 },
            { id: 'D', text: 'Go directly to the education board to mandate participation.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 14,
        section: 'C',
        sectionName: SECTION_NAMES.C,
        text: 'How do you build a sustainable student wellness club in a school?',
        options: [
            { id: 'A', text: 'Create it yourself and hand it over to students.', value: 0 },
            { id: 'B', text: 'Identify passionate student leaders, provide training and resources, and gradually transition ownership to them.', value: 1 },
            { id: 'C', text: 'Make it mandatory for all students.', value: 0 },
            { id: 'D', text: 'Rely on teachers to run everything.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 15,
        section: 'C',
        sectionName: SECTION_NAMES.C,
        text: 'What is the best channel to reach rural students who may not have internet access?',
        options: [
            { id: 'A', text: 'Social media campaigns.', value: 0 },
            { id: 'B', text: 'Partner with local community leaders, teachers, and use printed materials or offline-capable tools.', value: 1 },
            { id: 'C', text: 'Wait for them to come to you.', value: 0 },
            { id: 'D', text: 'Focus only on urban schools for now.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 16,
        section: 'C',
        sectionName: SECTION_NAMES.C,
        text: 'A student opens up to you about family problems during an outreach session. What do you do?',
        options: [
            { id: 'A', text: 'Give advice on how to solve their family issues.', value: 0 },
            { id: 'B', text: 'Listen empathetically, validate their feelings, and connect them with appropriate support resources.', value: 1 },
            { id: 'C', text: 'Redirect the conversation back to the assessment.', value: 0 },
            { id: 'D', text: 'Promise to keep it secret from everyone.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 17,
        section: 'C',
        sectionName: SECTION_NAMES.C,
        text: 'How do you measure the success of an outreach program?',
        options: [
            { id: 'A', text: 'Number of schools visited.', value: 0 },
            { id: 'B', text: 'Student engagement metrics, follow-up rates, qualitative feedback, and long-term wellbeing improvements.', value: 1 },
            { id: 'C', text: 'Social media followers gained.', value: 0 },
            { id: 'D', text: 'Amount of media coverage received.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 18,
        section: 'C',
        sectionName: SECTION_NAMES.C,
        text: 'When recruiting volunteers for outreach, what quality is most important?',
        options: [
            { id: 'A', text: 'Professional psychology background.', value: 0 },
            { id: 'B', text: 'Genuine empathy, commitment to student wellbeing, and ability to maintain boundaries.', value: 1 },
            { id: 'C', text: 'Availability and free time.', value: 0 },
            { id: 'D', text: 'Public speaking skills.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 19,
        section: 'C',
        sectionName: SECTION_NAMES.C,
        text: 'Parents are resistant to their children taking a mental health assessment. How do you address this?',
        options: [
            { id: 'A', text: 'Bypass parents and work directly with schools.', value: 0 },
            { id: 'B', text: 'Organize parent awareness sessions to destigmatize mental health and explain the assessment\'s supportive purpose.', value: 1 },
            { id: 'C', text: 'Make the assessment anonymous so parents don\'t need to know.', value: 0 },
            { id: 'D', text: 'Only work with students whose parents already consent.', value: 0 },
        ],
        correctAnswer: 'B',
    },

    // Section D: Legal & Cultural Sensitivity (6 questions)
    {
        id: 20,
        section: 'D',
        sectionName: SECTION_NAMES.D,
        text: 'A student is under 18. What is required before they take the assessment?',
        options: [
            { id: 'A', text: 'Nothing, if the school allows it.', value: 0 },
            { id: 'B', text: 'Informed consent from guardian/parent and age-appropriate assent from the student.', value: 1 },
            { id: 'C', text: 'Only verbal agreement from the student.', value: 0 },
            { id: 'D', text: 'Teacher\'s recommendation.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 21,
        section: 'D',
        sectionName: SECTION_NAMES.D,
        text: 'Assessment data reveals a student may be at risk of self-harm. What is the correct legal and ethical step?',
        options: [
            { id: 'A', text: 'Keep it confidential as promised.', value: 0 },
            { id: 'B', text: 'Follow the established safety protocol: escalate to appropriate authorities while being transparent with the student.', value: 1 },
            { id: 'C', text: 'Only inform the school counselor informally.', value: 0 },
            { id: 'D', text: 'Discuss it in the next team meeting.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 22,
        section: 'D',
        sectionName: SECTION_NAMES.D,
        text: 'How should student data be stored according to data protection principles?',
        options: [
            { id: 'A', text: 'In easily accessible spreadsheets for quick reference.', value: 0 },
            { id: 'B', text: 'Encrypted, with access controls, clear retention policies, and compliance with IT Act and privacy guidelines.', value: 1 },
            { id: 'C', text: 'Only on paper to avoid digital risks.', value: 0 },
            { id: 'D', text: 'Shared with partner schools for coordination.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 23,
        section: 'D',
        sectionName: SECTION_NAMES.D,
        text: 'A question uses terminology that might carry stigma in certain cultural contexts. What should you do?',
        options: [
            { id: 'A', text: 'Keep it as clinical language is precise.', value: 0 },
            { id: 'B', text: 'Consult with cultural advisors to rephrase using locally understood, non-stigmatizing language.', value: 1 },
            { id: 'C', text: 'Remove the question entirely.', value: 0 },
            { id: 'D', text: 'Add a definition footnote.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 24,
        section: 'D',
        sectionName: SECTION_NAMES.D,
        text: 'The assessment is available in English, Hindi, and Kannada. A school requests Telugu. How do you respond?',
        options: [
            { id: 'A', text: 'Use Google Translate immediately.', value: 0 },
            { id: 'B', text: 'Commit to creating a validated translation with native speakers and cultural adaptation, with a realistic timeline.', value: 1 },
            { id: 'C', text: 'Decline as Telugu is not supported.', value: 0 },
            { id: 'D', text: 'Ask students to use English version.', value: 0 },
        ],
        correctAnswer: 'B',
    },
    {
        id: 25,
        section: 'D',
        sectionName: SECTION_NAMES.D,
        text: 'What is the significance of including diverse voice artists for audio assessments?',
        options: [
            { id: 'A', text: 'It makes the app more interesting.', value: 0 },
            { id: 'B', text: 'Students feel more comfortable when they hear familiar accents and languages, improving engagement and honest responses.', value: 1 },
            { id: 'C', text: 'It is only for marketing purposes.', value: 0 },
            { id: 'D', text: 'It is not important if text is available.', value: 0 },
        ],
        correctAnswer: 'B',
    },
];

export const TOTAL_TEAM_QUESTIONS = TEAM_QUESTIONS.length;
export const TIME_LIMIT_MINUTES = 45;

// Role allocation algorithm for Sattva Edu
export interface SectionScores {
    A: number;
    B: number;
    C: number;
    D: number;
}

export interface RoleAllocation {
    role: string;
    description: string;
    tasks: string[];
}

export function calculateRoleAllocation(scores: SectionScores): RoleAllocation {
    const { A, B, C, D } = scores;

    // Team Lead: High in A (Leadership) and good overall
    if (A >= 5 && (B >= 4 || C >= 4)) {
        return {
            role: 'Team Lead',
            description: 'Strategic vision and team coordination. Balances organizational goals with team wellbeing.',
            tasks: ['Strategic Planning', 'Stakeholder Relations', 'Team Coordination', 'Decision Making'],
        };
    }

    // Research Lead: High in B
    if (B >= 5 && B >= A && B >= C && B >= D) {
        return {
            role: 'Research Lead',
            description: 'Ensures evidence-based approaches and maintains assessment quality.',
            tasks: ['Assessment Development', 'Data Analysis', 'Validation Studies', 'Best Practices Research'],
        };
    }

    // Outreach & Club Lead: High in C
    if (C >= 5) {
        return {
            role: 'Outreach & Club Lead',
            description: 'Building connections with schools and nurturing student wellness communities.',
            tasks: ['School Partnerships', 'Club Development', 'Community Building', 'Student Engagement'],
        };
    }

    // Legal Lead: High in D with focus on compliance
    if (D >= 5 && A >= 3) {
        return {
            role: 'Legal Lead',
            description: 'Ensures compliance and protects student interests through proper protocols.',
            tasks: ['Consent Management', 'Data Protection', 'Policy Development', 'Risk Assessment'],
        };
    }

    // Cultural Lead: High in D with community focus
    if (D >= 4 && C >= 4) {
        return {
            role: 'Cultural Lead',
            description: 'Champions cultural sensitivity and ensures programs resonate with diverse communities.',
            tasks: ['Cultural Adaptation', 'Language Localization', 'Community Liaising', 'Inclusion Advocacy'],
        };
    }

    // Generalist
    return {
        role: 'Program Coordinator',
        description: 'Versatile team member supporting multiple areas with balanced skills.',
        tasks: ['Cross-functional Support', 'Program Execution', 'Documentation', 'Quality Assurance'],
    };
}
