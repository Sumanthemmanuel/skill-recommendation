import type { IQQuestionRaw } from '../iqTypes';

const DOMAIN = 'numerical_ability' as const;
const CATEGORY = 'Numerical Ability' as const;
const ICON = 'calculate' as const;
type Difficulty = 'easy' | 'medium' | 'hard';

function shuffle<T>(a: T[]): T[] {
    const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[b[i], b[j]] = [b[j], b[i]]; } return b;
}
function gw(correct: number, count: number): number[] {
    const s = new Set<number>();
    [correct + 1, correct - 1, correct + 5, correct - 5, correct + 10, correct - 10, correct * 2, Math.floor(correct / 2)].forEach(v => { if (v > 0 && v !== correct) s.add(v); });
    return [...s].slice(0, count);
}

function makeNumQ(id: string, d: Difficulty, ans: string, wrongs: string[], en: [string, string], hi: [string, string], kn: [string, string]): IQQuestionRaw {
    const allOpts = [ans, ...wrongs.slice(0, 3)];
    const shuffled = shuffle(allOpts);
    return {
        id, domain: DOMAIN, category: CATEGORY, categoryIcon: ICON, difficulty: d, timeLimit: 60,
        correctOptionIndex: shuffled.indexOf(ans),
        translations: {
            en: { title: en[0], description: en[1], options: shuffled },
            hi: { title: hi[0], description: hi[1], options: shuffled },
            kn: { title: kn[0], description: kn[1], options: shuffled },
        },
    };
}

function pctQ(id: string, pct: number, val: number): IQQuestionRaw {
    const ans = Math.round(pct * val / 100);
    return makeNumQ(id, 'easy', String(ans), gw(ans, 3).map(String),
        [`What is ${pct}% of ${val}?`, 'Calculate the percentage.'],
        [`${val} का ${pct}% क्या है?`, 'प्रतिशत निकालें।'],
        [`${val} ರ ${pct}% ಎಷ್ಟು?`, 'ಶೇಕಡಾವಾರು ಲೆಕ್ಕ ಹಾಕಿ.']);
}
function sqrtQ(id: string, n: number): IQQuestionRaw {
    const ans = Math.round(Math.sqrt(n));
    return makeNumQ(id, 'easy', String(ans), gw(ans, 3).map(String),
        [`What is √${n}?`, 'Find the square root.'],
        [`√${n} क्या है?`, 'वर्गमूल ज्ञात करें।'],
        [`√${n} ಎಷ್ಟು?`, 'ವರ್ಗಮೂಲ ಕಂಡುಹಿಡಿಯಿರಿ.']);
}
function powQ(id: string, base: number, exp: number): IQQuestionRaw {
    const ans = Math.pow(base, exp);
    return makeNumQ(id, 'medium', String(ans), gw(ans, 3).map(String),
        [`What is ${base}^${exp}?`, 'Calculate the power.'],
        [`${base}^${exp} क्या है?`, 'घात निकालें।'],
        [`${base}^${exp} ಎಷ್ಟು?`, 'ಘಾತ ಲೆಕ್ಕ ಹಾಕಿ.']);
}
function _gcd(a: number, b: number): number { return b === 0 ? a : _gcd(b, a % b); }
function _lcm(a: number, b: number): number { return (a * b) / _gcd(a, b); }
function lcmQ(id: string, a: number, b: number): IQQuestionRaw {
    const ans = _lcm(a, b);
    return makeNumQ(id, 'medium', String(ans), gw(ans, 3).map(String),
        [`What is the LCM of ${a} and ${b}?`, 'Find the Least Common Multiple.'],
        [`${a} और ${b} का LCM क्या है?`, 'लघुत्तम समापवर्त्य ज्ञात करें।'],
        [`${a} ಮತ್ತು ${b} ರ LCM ಎಷ್ಟು?`, 'ಕನಿಷ್ಠ ಸಾಮಾನ್ಯ ಗುಣಕ ಕಂಡುಹಿಡಿಯಿರಿ.']);
}
function gcdQ(id: string, a: number, b: number): IQQuestionRaw {
    const ans = _gcd(a, b);
    return makeNumQ(id, 'medium', String(ans), gw(ans, 3).map(String),
        [`What is the GCD of ${a} and ${b}?`, 'Find the Greatest Common Divisor.'],
        [`${a} और ${b} का GCD क्या है?`, 'महत्तम समापवर्तक ज्ञात करें।'],
        [`${a} ಮತ್ತು ${b} ರ GCD ಎಷ್ಟು?`, 'ಮಹತ್ತಮ ಸಾಮಾನ್ಯ ಭಾಜಕ ಕಂಡುಹಿಡಿಯಿರಿ.']);
}
function siQ(id: string, p: number, r: number, t: number): IQQuestionRaw {
    const ans = p * r * t / 100;
    return makeNumQ(id, 'medium', `₹${ans}`, gw(ans, 3).map(v => `₹${v}`),
        [`Simple Interest on ₹${p} at ${r}% for ${t} years?`, 'SI = P×R×T/100'],
        [`₹${p} पर ${r}% की दर से ${t} वर्षों का साधारण ब्याज?`, 'SI = P×R×T/100'],
        [`₹${p} ಮೇಲೆ ${r}% ದರದಲ್ಲಿ ${t} ವರ್ಷಗಳ ಸರಳ ಬಡ್ಡಿ?`, 'SI = P×R×T/100']);
}
function ratioQ(id: string, a: number, b: number, total: number): IQQuestionRaw {
    const ans = Math.round(a * total / (a + b));
    return makeNumQ(id, 'medium', String(ans), gw(ans, 3).map(String),
        [`Ratio ${a}:${b}, total ${total}. First part?`, 'Use ratio formula.'],
        [`अनुपात ${a}:${b}, कुल ${total}। पहला भाग?`, 'अनुपात सूत्र उपयोग करें।'],
        [`ಅನುಪಾತ ${a}:${b}, ಒಟ್ಟು ${total}. ಮೊದಲ ಭಾಗ?`, 'ಅನುಪಾತ ಸೂತ್ರ ಬಳಸಿ.']);
}
function discQ(id: string, orig: number, disc: number): IQQuestionRaw {
    const ans = orig - Math.round(orig * disc / 100);
    return makeNumQ(id, 'easy', `₹${ans}`, gw(ans, 3).map(v => `₹${v}`),
        [`Original ₹${orig}, ${disc}% off. Final price?`, 'Calculate discounted price.'],
        [`मूल ₹${orig}, ${disc}% छूट। अंतिम कीमत?`, 'छूट के बाद कीमत निकालें।'],
        [`ಮೂಲ ₹${orig}, ${disc}% ರಿಯಾಯಿತಿ. ಅಂತಿಮ ಬೆಲೆ?`, 'ರಿಯಾಯಿತಿ ಬೆಲೆ ಲೆಕ್ಕ ಹಾಕಿ.']);
}
function speedQ(id: string, d: number, t: number): IQQuestionRaw {
    const ans = d / t;
    return makeNumQ(id, 'medium', `${ans} km/h`, gw(ans, 3).map(v => `${v} km/h`),
        [`Distance ${d} km in ${t} hours. Speed?`, 'Speed = Distance/Time'],
        [`${d} km ${t} घंटों में। गति?`, 'गति = दूरी/समय'],
        [`${d} km ${t} ಗಂಟೆಗಳಲ್ಲಿ. ವೇಗ?`, 'ವೇಗ = ದೂರ/ಸಮಯ']);
}

export function generateNumericalQuestions(): IQQuestionRaw[] {
    const qs: IQQuestionRaw[] = []; let n = 0;
    const id = () => `na${String(++n).padStart(3, '0')}`;
    // Percentages
    for (const [p, v] of [[10, 200], [15, 300], [20, 450], [25, 480], [30, 600], [40, 750], [50, 800], [5, 1000], [12, 500], [8, 250], [15, 600], [20, 350], [25, 800], [35, 400], [45, 200], [10, 550], [60, 300], [75, 400], [80, 500], [90, 100]]) qs.push(pctQ(id(), p, v));
    // Square roots
    for (const s of [4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400, 441, 484, 529, 576, 625]) qs.push(sqrtQ(id(), s));
    // Powers
    for (const [b, e] of [[2, 3], [2, 4], [2, 5], [2, 6], [2, 7], [2, 8], [2, 9], [2, 10], [3, 2], [3, 3], [3, 4], [3, 5], [4, 2], [4, 3], [4, 4], [5, 2], [5, 3], [5, 4], [6, 2], [6, 3], [7, 2], [7, 3], [8, 2], [9, 2], [10, 2], [10, 3], [11, 2], [12, 2]]) qs.push(powQ(id(), b, e));
    // LCM
    for (const [a, b] of [[4, 6], [6, 8], [8, 12], [9, 12], [10, 15], [12, 18], [15, 20], [14, 21], [16, 24], [18, 27], [20, 30], [24, 36], [6, 10], [9, 15], [12, 16], [15, 25], [10, 12], [8, 14], [6, 15], [21, 28]]) qs.push(lcmQ(id(), a, b));
    // GCD
    for (const [a, b] of [[12, 18], [15, 25], [20, 30], [24, 36], [28, 42], [30, 45], [36, 48], [40, 60], [48, 72], [54, 81], [16, 24], [18, 30], [21, 35], [25, 40], [32, 48], [14, 21], [27, 36], [33, 44], [35, 49], [42, 56]]) qs.push(gcdQ(id(), a, b));
    // Simple interest
    for (const [p, r, t] of [[1000, 5, 2], [2000, 10, 1], [3000, 8, 3], [5000, 10, 3], [4000, 7, 2], [6000, 5, 4], [8000, 12, 1], [10000, 6, 2], [1500, 9, 3], [2500, 4, 5], [7000, 3, 2], [500, 15, 4], [3500, 8, 2], [4500, 6, 3], [9000, 7, 1]]) qs.push(siQ(id(), p, r, t));
    // Ratios
    for (const [a, b, t] of [[2, 3, 50], [3, 5, 40], [1, 4, 100], [2, 7, 90], [3, 2, 75], [4, 5, 180], [5, 3, 160], [7, 3, 200], [1, 9, 100], [6, 4, 150], [3, 7, 200], [2, 5, 140], [4, 3, 210], [5, 7, 240], [8, 2, 100]]) qs.push(ratioQ(id(), a, b, t));
    // Discounts
    for (const [o, d] of [[500, 10], [800, 20], [1000, 15], [1200, 25], [300, 30], [600, 50], [1500, 40], [2000, 5], [900, 35], [750, 12], [400, 8], [1100, 22], [1800, 18], [2500, 16], [3000, 10]]) qs.push(discQ(id(), o, d));
    // Speed
    for (const [ds, t] of [[100, 2], [120, 3], [150, 5], [200, 4], [60, 1], [180, 6], [240, 8], [300, 10], [90, 3], [210, 7], [360, 12], [450, 9], [80, 2], [160, 4], [280, 7]]) qs.push(speedQ(id(), ds, t));
    return qs;
}
