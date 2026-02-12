// IQ Test Questions - Beta Version
// Inspired by NIMHANS (National Institute of Mental Health and Neurosciences, India)
// cognitive assessment frameworks
// 50 questions total (10 per domain), 15 randomly selected per test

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

export const IQ_DOMAIN_COLORS: Record<IQDomain, { bg: string; text: string; gradient: string }> = {
    pattern_recognition: { bg: 'bg-violet-500', text: 'text-violet-500', gradient: 'from-violet-500 to-purple-600' },
    logical_reasoning: { bg: 'bg-blue-500', text: 'text-blue-500', gradient: 'from-blue-500 to-cyan-500' },
    numerical_ability: { bg: 'bg-emerald-500', text: 'text-emerald-500', gradient: 'from-emerald-500 to-teal-500' },
    spatial_reasoning: { bg: 'bg-orange-500', text: 'text-orange-500', gradient: 'from-orange-500 to-amber-500' },
    verbal_intelligence: { bg: 'bg-rose-500', text: 'text-rose-500', gradient: 'from-rose-500 to-pink-500' },
};

// ============================================================
// FULL QUESTION BANK: 50 questions (10 per domain)
// ============================================================

const ALL_IQ_QUESTIONS: Omit<IQQuestion, 'number'>[] = [
    // ========================
    // PATTERN RECOGNITION (10)
    // ========================
    {
        id: 'pr1', domain: 'pattern_recognition', category: 'Pattern Recognition', categoryIcon: 'grid_view',
        title: 'What comes next in the sequence?', description: '2, 6, 18, 54, ?',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'pr1_c',
        options: [
            { id: 'pr1_a', label: '108', value: 0 }, { id: 'pr1_b', label: '148', value: 0 },
            { id: 'pr1_c', label: '162', value: 1 }, { id: 'pr1_d', label: '216', value: 0 },
        ],
    },
    {
        id: 'pr2', domain: 'pattern_recognition', category: 'Pattern Recognition', categoryIcon: 'grid_view',
        title: 'Find the missing number in the Fibonacci sequence.', description: '1, 1, 2, 3, 5, 8, 13, ?',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'pr2_b',
        options: [
            { id: 'pr2_a', label: '18', value: 0 }, { id: 'pr2_b', label: '21', value: 1 },
            { id: 'pr2_c', label: '26', value: 0 }, { id: 'pr2_d', label: '15', value: 0 },
        ],
    },
    {
        id: 'pr3', domain: 'pattern_recognition', category: 'Pattern Recognition', categoryIcon: 'grid_view',
        title: 'What comes next?', description: '3, 9, 27, 81, ?',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'pr3_d',
        options: [
            { id: 'pr3_a', label: '162', value: 0 }, { id: 'pr3_b', label: '216', value: 0 },
            { id: 'pr3_c', label: '324', value: 0 }, { id: 'pr3_d', label: '243', value: 1 },
        ],
    },
    {
        id: 'pr4', domain: 'pattern_recognition', category: 'Pattern Recognition', categoryIcon: 'grid_view',
        title: 'Complete the pattern.', description: '1, 4, 9, 16, 25, ?',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'pr4_a',
        options: [
            { id: 'pr4_a', label: '36', value: 1 }, { id: 'pr4_b', label: '30', value: 0 },
            { id: 'pr4_c', label: '49', value: 0 }, { id: 'pr4_d', label: '35', value: 0 },
        ],
    },
    {
        id: 'pr5', domain: 'pattern_recognition', category: 'Pattern Recognition', categoryIcon: 'grid_view',
        title: 'What is the next number?', description: '2, 3, 5, 7, 11, 13, ?',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'pr5_c',
        options: [
            { id: 'pr5_a', label: '15', value: 0 }, { id: 'pr5_b', label: '19', value: 0 },
            { id: 'pr5_c', label: '17', value: 1 }, { id: 'pr5_d', label: '21', value: 0 },
        ],
    },
    {
        id: 'pr6', domain: 'pattern_recognition', category: 'Pattern Recognition', categoryIcon: 'grid_view',
        title: 'Find the missing number.', description: '5, 10, 20, 40, ?',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'pr6_b',
        options: [
            { id: 'pr6_a', label: '60', value: 0 }, { id: 'pr6_b', label: '80', value: 1 },
            { id: 'pr6_c', label: '100', value: 0 }, { id: 'pr6_d', label: '50', value: 0 },
        ],
    },
    {
        id: 'pr7', domain: 'pattern_recognition', category: 'Pattern Recognition', categoryIcon: 'grid_view',
        title: 'What comes next in this alternating pattern?', description: '1, 3, 2, 4, 3, 5, 4, ?',
        difficulty: 'hard', timeLimit: 60, correctOptionId: 'pr7_a',
        options: [
            { id: 'pr7_a', label: '6', value: 1 }, { id: 'pr7_b', label: '5', value: 0 },
            { id: 'pr7_c', label: '7', value: 0 }, { id: 'pr7_d', label: '3', value: 0 },
        ],
    },
    {
        id: 'pr8', domain: 'pattern_recognition', category: 'Pattern Recognition', categoryIcon: 'grid_view',
        title: 'Find the next term.', description: '0, 1, 1, 2, 3, 5, 8, 13, 21, ?',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'pr8_d',
        options: [
            { id: 'pr8_a', label: '28', value: 0 }, { id: 'pr8_b', label: '32', value: 0 },
            { id: 'pr8_c', label: '26', value: 0 }, { id: 'pr8_d', label: '34', value: 1 },
        ],
    },
    {
        id: 'pr9', domain: 'pattern_recognition', category: 'Pattern Recognition', categoryIcon: 'grid_view',
        title: 'What number completes this?', description: '100, 81, 64, 49, 36, ?',
        difficulty: 'hard', timeLimit: 60, correctOptionId: 'pr9_c',
        options: [
            { id: 'pr9_a', label: '16', value: 0 }, { id: 'pr9_b', label: '20', value: 0 },
            { id: 'pr9_c', label: '25', value: 1 }, { id: 'pr9_d', label: '30', value: 0 },
        ],
    },
    {
        id: 'pr10', domain: 'pattern_recognition', category: 'Pattern Recognition', categoryIcon: 'grid_view',
        title: 'Complete the sequence.', description: '2, 6, 12, 20, 30, ?',
        difficulty: 'hard', timeLimit: 60, correctOptionId: 'pr10_b',
        options: [
            { id: 'pr10_a', label: '40', value: 0 }, { id: 'pr10_b', label: '42', value: 1 },
            { id: 'pr10_c', label: '36', value: 0 }, { id: 'pr10_d', label: '48', value: 0 },
        ],
    },

    // ========================
    // LOGICAL REASONING (10)
    // ========================
    {
        id: 'lr1', domain: 'logical_reasoning', category: 'Logical Reasoning', categoryIcon: 'psychology',
        title: 'If all roses are flowers and some flowers fade quickly, which must be true?',
        description: 'Analyze the logical relationship between categories.',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'lr1_c',
        options: [
            { id: 'lr1_a', label: 'All roses fade quickly', value: 0 },
            { id: 'lr1_b', label: 'No roses fade quickly', value: 0 },
            { id: 'lr1_c', label: 'Some roses may fade quickly', value: 1 },
            { id: 'lr1_d', label: 'All flowers are roses', value: 0 },
        ],
    },
    {
        id: 'lr2', domain: 'logical_reasoning', category: 'Logical Reasoning', categoryIcon: 'psychology',
        title: 'Amit is taller than Ravi. Suresh is shorter than Ravi. Who is the tallest?',
        description: 'Determine the order from the given comparisons.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'lr2_a',
        options: [
            { id: 'lr2_a', label: 'Amit', value: 1 }, { id: 'lr2_b', label: 'Ravi', value: 0 },
            { id: 'lr2_c', label: 'Suresh', value: 0 }, { id: 'lr2_d', label: 'Cannot determine', value: 0 },
        ],
    },
    {
        id: 'lr3', domain: 'logical_reasoning', category: 'Logical Reasoning', categoryIcon: 'psychology',
        title: 'If APPLE is coded as 50 (A=1, P=16, P=16, L=12, E=5), how is "CAT" coded?',
        description: 'A=1, B=2, C=3... Z=26. Sum the letter values.',
        difficulty: 'hard', timeLimit: 60, correctOptionId: 'lr3_b',
        options: [
            { id: 'lr3_a', label: '21', value: 0 }, { id: 'lr3_b', label: '24', value: 1 },
            { id: 'lr3_c', label: '27', value: 0 }, { id: 'lr3_d', label: '30', value: 0 },
        ],
    },
    {
        id: 'lr4', domain: 'logical_reasoning', category: 'Logical Reasoning', categoryIcon: 'psychology',
        title: 'If a = 2 and b = 3, what is a² + b²?',
        description: 'Calculate the sum of squares.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'lr4_c',
        options: [
            { id: 'lr4_a', label: '10', value: 0 }, { id: 'lr4_b', label: '12', value: 0 },
            { id: 'lr4_c', label: '13', value: 1 }, { id: 'lr4_d', label: '25', value: 0 },
        ],
    },
    {
        id: 'lr5', domain: 'logical_reasoning', category: 'Logical Reasoning', categoryIcon: 'psychology',
        title: 'In a race, if you overtake the person in 2nd place, what position are you in now?',
        description: 'Think carefully about positions.',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'lr5_b',
        options: [
            { id: 'lr5_a', label: '1st', value: 0 }, { id: 'lr5_b', label: '2nd', value: 1 },
            { id: 'lr5_c', label: '3rd', value: 0 }, { id: 'lr5_d', label: 'Last', value: 0 },
        ],
    },
    {
        id: 'lr6', domain: 'logical_reasoning', category: 'Logical Reasoning', categoryIcon: 'psychology',
        title: 'All mammals breathe air. Whales are mammals. Therefore:',
        description: 'Apply the syllogism.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'lr6_a',
        options: [
            { id: 'lr6_a', label: 'Whales breathe air', value: 1 },
            { id: 'lr6_b', label: 'Whales live on land', value: 0 },
            { id: 'lr6_c', label: 'All air breathers are whales', value: 0 },
            { id: 'lr6_d', label: 'Some mammals are not whales', value: 0 },
        ],
    },
    {
        id: 'lr7', domain: 'logical_reasoning', category: 'Logical Reasoning', categoryIcon: 'psychology',
        title: 'A doctor says: "I have no brother, but that man\'s father is my father\'s son." Who is "that man"?',
        description: 'Decode the family relationship.',
        difficulty: 'hard', timeLimit: 60, correctOptionId: 'lr7_d',
        options: [
            { id: 'lr7_a', label: 'His nephew', value: 0 }, { id: 'lr7_b', label: 'His cousin', value: 0 },
            { id: 'lr7_c', label: 'His brother', value: 0 }, { id: 'lr7_d', label: 'His son', value: 1 },
        ],
    },
    {
        id: 'lr8', domain: 'logical_reasoning', category: 'Logical Reasoning', categoryIcon: 'psychology',
        title: 'If it takes 5 machines 5 minutes to make 5 widgets, how long does it take 100 machines to make 100 widgets?',
        description: 'Think about rates, not proportions.',
        difficulty: 'hard', timeLimit: 60, correctOptionId: 'lr8_a',
        options: [
            { id: 'lr8_a', label: '5 minutes', value: 1 }, { id: 'lr8_b', label: '100 minutes', value: 0 },
            { id: 'lr8_c', label: '50 minutes', value: 0 }, { id: 'lr8_d', label: '10 minutes', value: 0 },
        ],
    },
    {
        id: 'lr9', domain: 'logical_reasoning', category: 'Logical Reasoning', categoryIcon: 'psychology',
        title: 'Which conclusion follows? "No fish are birds. Some birds can sing."',
        description: 'Find the valid logical deduction.',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'lr9_c',
        options: [
            { id: 'lr9_a', label: 'Some fish can sing', value: 0 },
            { id: 'lr9_b', label: 'No fish can sing', value: 0 },
            { id: 'lr9_c', label: 'Some singing creatures are not fish', value: 1 },
            { id: 'lr9_d', label: 'All fish are silent', value: 0 },
        ],
    },
    {
        id: 'lr10', domain: 'logical_reasoning', category: 'Logical Reasoning', categoryIcon: 'psychology',
        title: 'A is B\'s sister. C is B\'s mother. D is C\'s father. E is D\'s mother. How is A related to D?',
        description: 'Trace the family tree.',
        difficulty: 'hard', timeLimit: 60, correctOptionId: 'lr10_b',
        options: [
            { id: 'lr10_a', label: 'Daughter', value: 0 }, { id: 'lr10_b', label: 'Granddaughter', value: 1 },
            { id: 'lr10_c', label: 'Grandmother', value: 0 }, { id: 'lr10_d', label: 'Sister', value: 0 },
        ],
    },

    // ========================
    // NUMERICAL ABILITY (10)
    // ========================
    {
        id: 'na1', domain: 'numerical_ability', category: 'Numerical Ability', categoryIcon: 'calculate',
        title: 'A train covers 120 km in 2 hours. What is its speed in m/s?',
        description: 'Convert km/h to m/s (÷ 3.6).',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'na1_c',
        options: [
            { id: 'na1_a', label: '60 m/s', value: 0 }, { id: 'na1_b', label: '20 m/s', value: 0 },
            { id: 'na1_c', label: '16.67 m/s', value: 1 }, { id: 'na1_d', label: '33.33 m/s', value: 0 },
        ],
    },
    {
        id: 'na2', domain: 'numerical_ability', category: 'Numerical Ability', categoryIcon: 'calculate',
        title: 'If 15% of a number is 45, what is the number?',
        description: 'Find the original number.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'na2_a',
        options: [
            { id: 'na2_a', label: '300', value: 1 }, { id: 'na2_b', label: '250', value: 0 },
            { id: 'na2_c', label: '350', value: 0 }, { id: 'na2_d', label: '200', value: 0 },
        ],
    },
    {
        id: 'na3', domain: 'numerical_ability', category: 'Numerical Ability', categoryIcon: 'calculate',
        title: 'What is the next prime number after 29?',
        description: 'A prime has exactly two factors: 1 and itself.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'na3_b',
        options: [
            { id: 'na3_a', label: '30', value: 0 }, { id: 'na3_b', label: '31', value: 1 },
            { id: 'na3_c', label: '33', value: 0 }, { id: 'na3_d', label: '37', value: 0 },
        ],
    },
    {
        id: 'na4', domain: 'numerical_ability', category: 'Numerical Ability', categoryIcon: 'calculate',
        title: 'What is 25% of 480?',
        description: 'Calculate the percentage.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'na4_c',
        options: [
            { id: 'na4_a', label: '100', value: 0 }, { id: 'na4_b', label: '110', value: 0 },
            { id: 'na4_c', label: '120', value: 1 }, { id: 'na4_d', label: '96', value: 0 },
        ],
    },
    {
        id: 'na5', domain: 'numerical_ability', category: 'Numerical Ability', categoryIcon: 'calculate',
        title: 'If a shirt costs ₹800 after a 20% discount, what was the original price?',
        description: 'Work backwards from the discounted price.',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'na5_a',
        options: [
            { id: 'na5_a', label: '₹1,000', value: 1 }, { id: 'na5_b', label: '₹960', value: 0 },
            { id: 'na5_c', label: '₹1,100', value: 0 }, { id: 'na5_d', label: '₹900', value: 0 },
        ],
    },
    {
        id: 'na6', domain: 'numerical_ability', category: 'Numerical Ability', categoryIcon: 'calculate',
        title: 'What is the LCM of 12 and 18?',
        description: 'Find the Least Common Multiple.',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'na6_b',
        options: [
            { id: 'na6_a', label: '24', value: 0 }, { id: 'na6_b', label: '36', value: 1 },
            { id: 'na6_c', label: '72', value: 0 }, { id: 'na6_d', label: '6', value: 0 },
        ],
    },
    {
        id: 'na7', domain: 'numerical_ability', category: 'Numerical Ability', categoryIcon: 'calculate',
        title: 'A sum of ₹5,000 earns 10% simple interest per year. What is the interest after 3 years?',
        description: 'Simple Interest = P × R × T / 100.',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'na7_d',
        options: [
            { id: 'na7_a', label: '₹500', value: 0 }, { id: 'na7_b', label: '₹1,000', value: 0 },
            { id: 'na7_c', label: '₹1,200', value: 0 }, { id: 'na7_d', label: '₹1,500', value: 1 },
        ],
    },
    {
        id: 'na8', domain: 'numerical_ability', category: 'Numerical Ability', categoryIcon: 'calculate',
        title: 'What is √(144) + √(81)?',
        description: 'Calculate each square root and add.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'na8_c',
        options: [
            { id: 'na8_a', label: '20', value: 0 }, { id: 'na8_b', label: '22', value: 0 },
            { id: 'na8_c', label: '21', value: 1 }, { id: 'na8_d', label: '23', value: 0 },
        ],
    },
    {
        id: 'na9', domain: 'numerical_ability', category: 'Numerical Ability', categoryIcon: 'calculate',
        title: 'A ratio of boys to girls is 3:5. If there are 40 students, how many boys?',
        description: 'Use ratio to find the count.',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'na9_a',
        options: [
            { id: 'na9_a', label: '15', value: 1 }, { id: 'na9_b', label: '24', value: 0 },
            { id: 'na9_c', label: '20', value: 0 }, { id: 'na9_d', label: '12', value: 0 },
        ],
    },
    {
        id: 'na10', domain: 'numerical_ability', category: 'Numerical Ability', categoryIcon: 'calculate',
        title: 'What is the value of 2⁸?',
        description: 'Calculate 2 raised to the power 8.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'na10_b',
        options: [
            { id: 'na10_a', label: '128', value: 0 }, { id: 'na10_b', label: '256', value: 1 },
            { id: 'na10_c', label: '512', value: 0 }, { id: 'na10_d', label: '64', value: 0 },
        ],
    },

    // ========================
    // SPATIAL REASONING (10)
    // ========================
    {
        id: 'sr1', domain: 'spatial_reasoning', category: 'Spatial Reasoning', categoryIcon: 'view_in_ar',
        title: 'If you fold a square paper diagonally, what shape do you get?',
        description: 'Visualize the folding process.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'sr1_b',
        options: [
            { id: 'sr1_a', label: 'Rectangle', value: 0 }, { id: 'sr1_b', label: 'Triangle', value: 1 },
            { id: 'sr1_c', label: 'Pentagon', value: 0 }, { id: 'sr1_d', label: 'Smaller Square', value: 0 },
        ],
    },
    {
        id: 'sr2', domain: 'spatial_reasoning', category: 'Spatial Reasoning', categoryIcon: 'view_in_ar',
        title: 'How many faces does a cube have?',
        description: 'Count the flat surfaces of a 3D cube.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'sr2_c',
        options: [
            { id: 'sr2_a', label: '4', value: 0 }, { id: 'sr2_b', label: '8', value: 0 },
            { id: 'sr2_c', label: '6', value: 1 }, { id: 'sr2_d', label: '12', value: 0 },
        ],
    },
    {
        id: 'sr3', domain: 'spatial_reasoning', category: 'Spatial Reasoning', categoryIcon: 'view_in_ar',
        title: 'A clock shows 3:15. What angle between the hour and minute hands?',
        description: 'The hour hand moves as minutes pass.',
        difficulty: 'hard', timeLimit: 60, correctOptionId: 'sr3_a',
        options: [
            { id: 'sr3_a', label: '7.5°', value: 1 }, { id: 'sr3_b', label: '0°', value: 0 },
            { id: 'sr3_c', label: '15°', value: 0 }, { id: 'sr3_d', label: '90°', value: 0 },
        ],
    },
    {
        id: 'sr4', domain: 'spatial_reasoning', category: 'Spatial Reasoning', categoryIcon: 'view_in_ar',
        title: 'How many edges does a cube have?',
        description: 'Count all the edges of a cube.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'sr4_d',
        options: [
            { id: 'sr4_a', label: '6', value: 0 }, { id: 'sr4_b', label: '8', value: 0 },
            { id: 'sr4_c', label: '10', value: 0 }, { id: 'sr4_d', label: '12', value: 1 },
        ],
    },
    {
        id: 'sr5', domain: 'spatial_reasoning', category: 'Spatial Reasoning', categoryIcon: 'view_in_ar',
        title: 'If you look at an object from above, which view do you see?',
        description: 'Identify the bird\'s-eye visualization.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'sr5_a',
        options: [
            { id: 'sr5_a', label: 'Top view (plan)', value: 1 }, { id: 'sr5_b', label: 'Side view', value: 0 },
            { id: 'sr5_c', label: 'Front view', value: 0 }, { id: 'sr5_d', label: 'Perspective view', value: 0 },
        ],
    },
    {
        id: 'sr6', domain: 'spatial_reasoning', category: 'Spatial Reasoning', categoryIcon: 'view_in_ar',
        title: 'A mirror is placed to the right of an image. Which direction does the text appear?',
        description: 'Think about lateral inversion.',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'sr6_c',
        options: [
            { id: 'sr6_a', label: 'Same direction', value: 0 }, { id: 'sr6_b', label: 'Upside down', value: 0 },
            { id: 'sr6_c', label: 'Laterally inverted', value: 1 }, { id: 'sr6_d', label: 'Rotated 90°', value: 0 },
        ],
    },
    {
        id: 'sr7', domain: 'spatial_reasoning', category: 'Spatial Reasoning', categoryIcon: 'view_in_ar',
        title: 'How many triangles are in a divided triangle with 1 horizontal line through the middle?',
        description: 'Count both small and large triangles.',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'sr7_b',
        options: [
            { id: 'sr7_a', label: '2', value: 0 }, { id: 'sr7_b', label: '3', value: 1 },
            { id: 'sr7_c', label: '4', value: 0 }, { id: 'sr7_d', label: '5', value: 0 },
        ],
    },
    {
        id: 'sr8', domain: 'spatial_reasoning', category: 'Spatial Reasoning', categoryIcon: 'view_in_ar',
        title: 'Rotate the letter "N" 180 degrees. What does it look like?',
        description: 'Imagine rotating in the plane.',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'sr8_a',
        options: [
            { id: 'sr8_a', label: 'N (same)', value: 1 }, { id: 'sr8_b', label: 'Z', value: 0 },
            { id: 'sr8_c', label: 'И', value: 0 }, { id: 'sr8_d', label: 'U', value: 0 },
        ],
    },
    {
        id: 'sr9', domain: 'spatial_reasoning', category: 'Spatial Reasoning', categoryIcon: 'view_in_ar',
        title: 'How many vertices does a triangular pyramid (tetrahedron) have?',
        description: 'Count the corner points.',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'sr9_c',
        options: [
            { id: 'sr9_a', label: '3', value: 0 }, { id: 'sr9_b', label: '5', value: 0 },
            { id: 'sr9_c', label: '4', value: 1 }, { id: 'sr9_d', label: '6', value: 0 },
        ],
    },
    {
        id: 'sr10', domain: 'spatial_reasoning', category: 'Spatial Reasoning', categoryIcon: 'view_in_ar',
        title: 'If you cut a cylinder straight across, what shape is the cross-section?',
        description: 'Imagine slicing perpendicular to the axis.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'sr10_a',
        options: [
            { id: 'sr10_a', label: 'Circle', value: 1 }, { id: 'sr10_b', label: 'Oval', value: 0 },
            { id: 'sr10_c', label: 'Rectangle', value: 0 }, { id: 'sr10_d', label: 'Square', value: 0 },
        ],
    },

    // ========================
    // VERBAL INTELLIGENCE (10)
    // ========================
    {
        id: 'vi1', domain: 'verbal_intelligence', category: 'Verbal Intelligence', categoryIcon: 'menu_book',
        title: 'Choose the word OPPOSITE in meaning to "Benevolent".',
        description: 'Find the antonym.',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'vi1_d',
        options: [
            { id: 'vi1_a', label: 'Kind', value: 0 }, { id: 'vi1_b', label: 'Generous', value: 0 },
            { id: 'vi1_c', label: 'Charitable', value: 0 }, { id: 'vi1_d', label: 'Malevolent', value: 1 },
        ],
    },
    {
        id: 'vi2', domain: 'verbal_intelligence', category: 'Verbal Intelligence', categoryIcon: 'menu_book',
        title: 'Which word does NOT belong? Dog, Cat, Parrot, Elephant, Sparrow',
        description: 'Find the odd one out based on classification.',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'vi2_c',
        options: [
            { id: 'vi2_a', label: 'Dog', value: 0 }, { id: 'vi2_b', label: 'Cat', value: 0 },
            { id: 'vi2_c', label: 'Sparrow', value: 1 }, { id: 'vi2_d', label: 'Elephant', value: 0 },
        ],
    },
    {
        id: 'vi3', domain: 'verbal_intelligence', category: 'Verbal Intelligence', categoryIcon: 'menu_book',
        title: 'Complete: Pen is to Writer as Scalpel is to ___',
        description: 'Identify the profession using the tool.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'vi3_b',
        options: [
            { id: 'vi3_a', label: 'Artist', value: 0 }, { id: 'vi3_b', label: 'Surgeon', value: 1 },
            { id: 'vi3_c', label: 'Carpenter', value: 0 }, { id: 'vi3_d', label: 'Teacher', value: 0 },
        ],
    },
    {
        id: 'vi4', domain: 'verbal_intelligence', category: 'Verbal Intelligence', categoryIcon: 'menu_book',
        title: 'Choose the word most similar to "Ephemeral".',
        description: 'Find the synonym.',
        difficulty: 'hard', timeLimit: 60, correctOptionId: 'vi4_a',
        options: [
            { id: 'vi4_a', label: 'Transient', value: 1 }, { id: 'vi4_b', label: 'Permanent', value: 0 },
            { id: 'vi4_c', label: 'Eternal', value: 0 }, { id: 'vi4_d', label: 'Robust', value: 0 },
        ],
    },
    {
        id: 'vi5', domain: 'verbal_intelligence', category: 'Verbal Intelligence', categoryIcon: 'menu_book',
        title: 'Complete: Book is to Library as Painting is to ___',
        description: 'Find the analogous location.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'vi5_c',
        options: [
            { id: 'vi5_a', label: 'Studio', value: 0 }, { id: 'vi5_b', label: 'Canvas', value: 0 },
            { id: 'vi5_c', label: 'Gallery', value: 1 }, { id: 'vi5_d', label: 'Frame', value: 0 },
        ],
    },
    {
        id: 'vi6', domain: 'verbal_intelligence', category: 'Verbal Intelligence', categoryIcon: 'menu_book',
        title: 'Which does NOT belong? Apple, Mango, Carrot, Banana, Grape',
        description: 'Find the odd one out.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'vi6_c',
        options: [
            { id: 'vi6_a', label: 'Apple', value: 0 }, { id: 'vi6_b', label: 'Mango', value: 0 },
            { id: 'vi6_c', label: 'Carrot', value: 1 }, { id: 'vi6_d', label: 'Grape', value: 0 },
        ],
    },
    {
        id: 'vi7', domain: 'verbal_intelligence', category: 'Verbal Intelligence', categoryIcon: 'menu_book',
        title: 'Choose the word OPPOSITE to "Audacious".',
        description: 'Find the antonym of bold/daring.',
        difficulty: 'hard', timeLimit: 60, correctOptionId: 'vi7_b',
        options: [
            { id: 'vi7_a', label: 'Brave', value: 0 }, { id: 'vi7_b', label: 'Timid', value: 1 },
            { id: 'vi7_c', label: 'Fearless', value: 0 }, { id: 'vi7_d', label: 'Reckless', value: 0 },
        ],
    },
    {
        id: 'vi8', domain: 'verbal_intelligence', category: 'Verbal Intelligence', categoryIcon: 'menu_book',
        title: 'Complete: Eye is to See as Ear is to ___',
        description: 'Find the analogous function.',
        difficulty: 'easy', timeLimit: 60, correctOptionId: 'vi8_a',
        options: [
            { id: 'vi8_a', label: 'Hear', value: 1 }, { id: 'vi8_b', label: 'Sound', value: 0 },
            { id: 'vi8_c', label: 'Nose', value: 0 }, { id: 'vi8_d', label: 'Music', value: 0 },
        ],
    },
    {
        id: 'vi9', domain: 'verbal_intelligence', category: 'Verbal Intelligence', categoryIcon: 'menu_book',
        title: '"Procrastinate" most closely means:',
        description: 'Choose the closest meaning.',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'vi9_d',
        options: [
            { id: 'vi9_a', label: 'Hurry', value: 0 }, { id: 'vi9_b', label: 'Plan ahead', value: 0 },
            { id: 'vi9_c', label: 'Complete quickly', value: 0 }, { id: 'vi9_d', label: 'Delay or postpone', value: 1 },
        ],
    },
    {
        id: 'vi10', domain: 'verbal_intelligence', category: 'Verbal Intelligence', categoryIcon: 'menu_book',
        title: 'Which pair has the same relationship as "Teacher : Student"?',
        description: 'Find the analogous pair.',
        difficulty: 'medium', timeLimit: 60, correctOptionId: 'vi10_c',
        options: [
            { id: 'vi10_a', label: 'Father : Mother', value: 0 }, { id: 'vi10_b', label: 'King : Queen', value: 0 },
            { id: 'vi10_c', label: 'Doctor : Patient', value: 1 }, { id: 'vi10_d', label: 'Brother : Sister', value: 0 },
        ],
    },
];

// ============================================================
// RANDOMIZATION: Select 3 questions per domain (15 total)
// ============================================================

function shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

export function generateRandomQuestions(): IQQuestion[] {
    const domains: IQDomain[] = [
        'pattern_recognition', 'logical_reasoning', 'numerical_ability',
        'spatial_reasoning', 'verbal_intelligence'
    ];

    const selected: Omit<IQQuestion, 'number'>[] = [];

    for (const domain of domains) {
        const domainQuestions = ALL_IQ_QUESTIONS.filter(q => q.domain === domain);
        const shuffled = shuffleArray(domainQuestions);
        selected.push(...shuffled.slice(0, 3));
    }

    // Shuffle all selected questions for variety
    const finalQuestions = shuffleArray(selected);

    // Assign numbers
    return finalQuestions.map((q, index) => ({
        ...q,
        number: index + 1,
    }));
}

export const TOTAL_IQ_QUESTIONS = 15;
export const TOTAL_QUESTION_BANK = ALL_IQ_QUESTIONS.length;
