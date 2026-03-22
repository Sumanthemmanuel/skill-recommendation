// IQ Test Types - Multilingual Question Bank
// Inspired by NIMHANS cognitive assessment frameworks

export type IQDomain =
    | 'pattern_recognition'
    | 'logical_reasoning'
    | 'numerical_ability'
    | 'spatial_reasoning'
    | 'verbal_intelligence';

export type IQLanguage = 'en' | 'hi' | 'kn';

export interface IQOptionTranslation {
    label: string;
}

export interface IQQuestionTranslation {
    title: string;
    description: string;
    options: string[]; // labels for options A, B, C, D in order
}

export interface IQQuestionRaw {
    id: string;
    domain: IQDomain;
    category: string;
    categoryIcon: string;
    difficulty: 'easy' | 'medium' | 'hard';
    timeLimit: number;
    correctOptionIndex: number; // 0-3 index of the correct answer
    translations: Record<IQLanguage, IQQuestionTranslation>;
}

export interface IQQuestion {
    id: string;
    number: number;
    domain: IQDomain;
    category: string;
    categoryIcon: string;
    difficulty: 'easy' | 'medium' | 'hard';
    timeLimit: number;
    correctOptionIndex: number;
    translations: Record<IQLanguage, IQQuestionTranslation>;
}

export interface IQOption {
    id: string;
    label: string;
    index: number;
}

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

export function getQuestionText(question: IQQuestion | IQQuestionRaw, lang: IQLanguage): IQQuestionTranslation {
    return question.translations[lang] || question.translations['en'];
}

export function getOptionsForQuestion(question: IQQuestion | IQQuestionRaw, lang: IQLanguage): IQOption[] {
    const text = getQuestionText(question, lang);
    return text.options.map((label, index) => ({
        id: `${question.id}_${index}`,
        label,
        index,
    }));
}
