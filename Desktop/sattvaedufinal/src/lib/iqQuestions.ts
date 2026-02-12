// IQ Test Questions - Beta Version
// Inspired by NIMHANS (National Institute of Mental Health and Neurosciences, India)
// cognitive assessment frameworks

export interface IQOption {
    id: string;
    label: string;
    value: number; // 0 = incorrect, 1 = correct
}

export interface IQQuestion {
    id: string;
    number: number;
    domain: IQDomain;
    category: string;
    categoryIcon: string;
    title: string;
    description: string;
    options: IQOption[];
    correctOptionId: string;
    difficulty: 'easy' | 'medium' | 'hard';
    timeLimit: number; // seconds
}

export type IQDomain =
    | 'pattern_recognition'
    | 'logical_reasoning'
    | 'numerical_ability'
    | 'spatial_reasoning'
    | 'verbal_intelligence';

export const IQ_DOMAIN_LABELS: Record<IQDomain, string> = {
    pattern_recognition: 'Pattern Recognition',
    logical_reasoning: 'Logical Reasoning',
    numerical_ability: 'Numerical Ability',
    spatial_reasoning: 'Spatial Reasoning',
    verbal_intelligence: 'Verbal Intelligence',
};

export const IQ_DOMAIN_ICONS: Record<IQDomain, string> = {
    pattern_recognition: 'grid_view',
    logical_reasoning: 'psychology',
    numerical_ability: 'calculate',
    spatial_reasoning: 'view_in_ar',
    verbal_intelligence: 'menu_book',
};

export const IQ_QUESTIONS: IQQuestion[] = [
    // === PATTERN RECOGNITION (3 questions) ===
    {
        id: 'iq1',
        number: 1,
        domain: 'pattern_recognition',
        category: 'Pattern Recognition',
        categoryIcon: 'grid_view',
        title: 'What comes next in the sequence?',
        description: '2, 6, 18, 54, ?',
        difficulty: 'easy',
        timeLimit: 60,
        correctOptionId: 'iq1_c',
        options: [
            { id: 'iq1_a', label: '108', value: 0 },
            { id: 'iq1_b', label: '148', value: 0 },
            { id: 'iq1_c', label: '162', value: 1 },
            { id: 'iq1_d', label: '216', value: 0 },
        ],
    },
    {
        id: 'iq2',
        number: 2,
        domain: 'pattern_recognition',
        category: 'Pattern Recognition',
        categoryIcon: 'grid_view',
        title: 'Identify the pattern and find the missing number.',
        description: '1, 1, 2, 3, 5, 8, 13, ?',
        difficulty: 'easy',
        timeLimit: 60,
        correctOptionId: 'iq2_b',
        options: [
            { id: 'iq2_a', label: '18', value: 0 },
            { id: 'iq2_b', label: '21', value: 1 },
            { id: 'iq2_c', label: '26', value: 0 },
            { id: 'iq2_d', label: '15', value: 0 },
        ],
    },
    {
        id: 'iq3',
        number: 3,
        domain: 'pattern_recognition',
        category: 'Pattern Recognition',
        categoryIcon: 'grid_view',
        title: 'What comes next in this sequence?',
        description: '3, 9, 27, 81, ?',
        difficulty: 'medium',
        timeLimit: 60,
        correctOptionId: 'iq3_d',
        options: [
            { id: 'iq3_a', label: '162', value: 0 },
            { id: 'iq3_b', label: '216', value: 0 },
            { id: 'iq3_c', label: '324', value: 0 },
            { id: 'iq3_d', label: '243', value: 1 },
        ],
    },

    // === LOGICAL REASONING (3 questions) ===
    {
        id: 'iq4',
        number: 4,
        domain: 'logical_reasoning',
        category: 'Logical Reasoning',
        categoryIcon: 'psychology',
        title: 'If all roses are flowers and some flowers fade quickly, which statement must be true?',
        description: 'Think carefully about the logical relationship between the categories.',
        difficulty: 'medium',
        timeLimit: 60,
        correctOptionId: 'iq4_c',
        options: [
            { id: 'iq4_a', label: 'All roses fade quickly', value: 0 },
            { id: 'iq4_b', label: 'No roses fade quickly', value: 0 },
            { id: 'iq4_c', label: 'Some roses may fade quickly', value: 1 },
            { id: 'iq4_d', label: 'All flowers are roses', value: 0 },
        ],
    },
    {
        id: 'iq5',
        number: 5,
        domain: 'logical_reasoning',
        category: 'Logical Reasoning',
        categoryIcon: 'psychology',
        title: 'Amit is taller than Ravi. Suresh is shorter than Ravi. Who is the tallest?',
        description: 'Determine the order based on the given comparisons.',
        difficulty: 'easy',
        timeLimit: 60,
        correctOptionId: 'iq5_a',
        options: [
            { id: 'iq5_a', label: 'Amit', value: 1 },
            { id: 'iq5_b', label: 'Ravi', value: 0 },
            { id: 'iq5_c', label: 'Suresh', value: 0 },
            { id: 'iq5_d', label: 'Cannot be determined', value: 0 },
        ],
    },
    {
        id: 'iq6',
        number: 6,
        domain: 'logical_reasoning',
        category: 'Logical Reasoning',
        categoryIcon: 'psychology',
        title: 'If APPLE is coded as 50 (A=1, P=16, P=16, L=12, E=5), how is "CAT" coded?',
        description: 'Use the same letter-to-number logic: A=1, B=2, C=3... Z=26.',
        difficulty: 'hard',
        timeLimit: 60,
        correctOptionId: 'iq6_b',
        options: [
            { id: 'iq6_a', label: '21', value: 0 },
            { id: 'iq6_b', label: '24', value: 1 },
            { id: 'iq6_c', label: '27', value: 0 },
            { id: 'iq6_d', label: '30', value: 0 },
        ],
    },

    // === NUMERICAL ABILITY (3 questions) ===
    {
        id: 'iq7',
        number: 7,
        domain: 'numerical_ability',
        category: 'Numerical Ability',
        categoryIcon: 'calculate',
        title: 'A train covers 120 km in 2 hours. What is its speed in m/s?',
        description: 'Convert from km/h to m/s (divide by 3.6).',
        difficulty: 'medium',
        timeLimit: 60,
        correctOptionId: 'iq7_c',
        options: [
            { id: 'iq7_a', label: '60 m/s', value: 0 },
            { id: 'iq7_b', label: '20 m/s', value: 0 },
            { id: 'iq7_c', label: '16.67 m/s', value: 1 },
            { id: 'iq7_d', label: '33.33 m/s', value: 0 },
        ],
    },
    {
        id: 'iq8',
        number: 8,
        domain: 'numerical_ability',
        category: 'Numerical Ability',
        categoryIcon: 'calculate',
        title: 'If 15% of a number is 45, what is the number?',
        description: 'Find the original number using percentage calculation.',
        difficulty: 'easy',
        timeLimit: 60,
        correctOptionId: 'iq8_a',
        options: [
            { id: 'iq8_a', label: '300', value: 1 },
            { id: 'iq8_b', label: '250', value: 0 },
            { id: 'iq8_c', label: '350', value: 0 },
            { id: 'iq8_d', label: '200', value: 0 },
        ],
    },
    {
        id: 'iq9',
        number: 9,
        domain: 'numerical_ability',
        category: 'Numerical Ability',
        categoryIcon: 'calculate',
        title: 'What is the next prime number after 29?',
        description: 'A prime number has exactly two factors: 1 and itself.',
        difficulty: 'easy',
        timeLimit: 60,
        correctOptionId: 'iq9_b',
        options: [
            { id: 'iq9_a', label: '30', value: 0 },
            { id: 'iq9_b', label: '31', value: 1 },
            { id: 'iq9_c', label: '33', value: 0 },
            { id: 'iq9_d', label: '37', value: 0 },
        ],
    },

    // === SPATIAL REASONING (3 questions) ===
    {
        id: 'iq10',
        number: 10,
        domain: 'spatial_reasoning',
        category: 'Spatial Reasoning',
        categoryIcon: 'view_in_ar',
        title: 'If you fold a square piece of paper in half diagonally, what shape do you get?',
        description: 'Visualize the folding process carefully.',
        difficulty: 'easy',
        timeLimit: 60,
        correctOptionId: 'iq10_b',
        options: [
            { id: 'iq10_a', label: 'Rectangle', value: 0 },
            { id: 'iq10_b', label: 'Triangle', value: 1 },
            { id: 'iq10_c', label: 'Pentagon', value: 0 },
            { id: 'iq10_d', label: 'Smaller Square', value: 0 },
        ],
    },
    {
        id: 'iq11',
        number: 11,
        domain: 'spatial_reasoning',
        category: 'Spatial Reasoning',
        categoryIcon: 'view_in_ar',
        title: 'How many faces does a cube have?',
        description: 'Count all the flat surfaces of a three-dimensional cube.',
        difficulty: 'easy',
        timeLimit: 60,
        correctOptionId: 'iq11_c',
        options: [
            { id: 'iq11_a', label: '4', value: 0 },
            { id: 'iq11_b', label: '8', value: 0 },
            { id: 'iq11_c', label: '6', value: 1 },
            { id: 'iq11_d', label: '12', value: 0 },
        ],
    },
    {
        id: 'iq12',
        number: 12,
        domain: 'spatial_reasoning',
        category: 'Spatial Reasoning',
        categoryIcon: 'view_in_ar',
        title: 'A clock shows 3:15. What is the angle between the hour and minute hands?',
        description: 'Consider that the hour hand moves as minutes pass.',
        difficulty: 'hard',
        timeLimit: 60,
        correctOptionId: 'iq12_a',
        options: [
            { id: 'iq12_a', label: '7.5°', value: 1 },
            { id: 'iq12_b', label: '0°', value: 0 },
            { id: 'iq12_c', label: '15°', value: 0 },
            { id: 'iq12_d', label: '90°', value: 0 },
        ],
    },

    // === VERBAL INTELLIGENCE (3 questions) ===
    {
        id: 'iq13',
        number: 13,
        domain: 'verbal_intelligence',
        category: 'Verbal Intelligence',
        categoryIcon: 'menu_book',
        title: 'Choose the word that is most nearly OPPOSITE in meaning to "Benevolent".',
        description: 'Think about the antonym of the given word.',
        difficulty: 'medium',
        timeLimit: 60,
        correctOptionId: 'iq13_d',
        options: [
            { id: 'iq13_a', label: 'Kind', value: 0 },
            { id: 'iq13_b', label: 'Generous', value: 0 },
            { id: 'iq13_c', label: 'Charitable', value: 0 },
            { id: 'iq13_d', label: 'Malevolent', value: 1 },
        ],
    },
    {
        id: 'iq14',
        number: 14,
        domain: 'verbal_intelligence',
        category: 'Verbal Intelligence',
        categoryIcon: 'menu_book',
        title: 'Which word does NOT belong in this group?',
        description: 'Dog, Cat, Parrot, Elephant, Sparrow',
        difficulty: 'medium',
        timeLimit: 60,
        correctOptionId: 'iq14_c',
        options: [
            { id: 'iq14_a', label: 'Dog', value: 0 },
            { id: 'iq14_b', label: 'Cat', value: 0 },
            { id: 'iq14_c', label: 'Sparrow', value: 1 },
            { id: 'iq14_d', label: 'Elephant', value: 0 },
        ],
    },
    {
        id: 'iq15',
        number: 15,
        domain: 'verbal_intelligence',
        category: 'Verbal Intelligence',
        categoryIcon: 'menu_book',
        title: 'Complete the analogy: Pen is to Writer as Scalpel is to ___',
        description: 'Identify the profession that uses the given tool.',
        difficulty: 'easy',
        timeLimit: 60,
        correctOptionId: 'iq15_b',
        options: [
            { id: 'iq15_a', label: 'Artist', value: 0 },
            { id: 'iq15_b', label: 'Surgeon', value: 1 },
            { id: 'iq15_c', label: 'Carpenter', value: 0 },
            { id: 'iq15_d', label: 'Teacher', value: 0 },
        ],
    },
];

export const TOTAL_IQ_QUESTIONS = IQ_QUESTIONS.length;
