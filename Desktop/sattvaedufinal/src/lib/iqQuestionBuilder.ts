// Compact question builder for IQ test
import type { IQQuestionRaw, IQDomain, IQLanguage } from './iqTypes';

// Compact format: [id, difficulty, correctIndex, timeLimit, en, hi, kn]
// where each lang = [title, description, opt1, opt2, opt3, opt4]
export type CompactQ = [
    string, // id
    'easy' | 'medium' | 'hard', // difficulty
    number, // correctIndex (0-3)
    number, // timeLimit
    [string, string, string, string, string, string], // en: [title, desc, o1, o2, o3, o4]
    [string, string, string, string, string, string], // hi
    [string, string, string, string, string, string], // kn
];

export function buildQuestions(domain: IQDomain, category: string, icon: string, data: CompactQ[]): IQQuestionRaw[] {
    return data.map(([id, difficulty, correctIndex, timeLimit, en, hi, kn]) => ({
        id,
        domain,
        category,
        categoryIcon: icon,
        difficulty,
        timeLimit,
        correctOptionIndex: correctIndex,
        translations: {
            en: { title: en[0], description: en[1], options: [en[2], en[3], en[4], en[5]] },
            hi: { title: hi[0], description: hi[1], options: [hi[2], hi[3], hi[4], hi[5]] },
            kn: { title: kn[0], description: kn[1], options: [kn[2], kn[3], kn[4], kn[5]] },
        },
    }));
}
