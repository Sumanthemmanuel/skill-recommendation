// Infinite IQ Question Generator
// Generates unique questions on-the-fly with progressive difficulty
import type { IQQuestion, IQQuestionRaw, IQDomain } from '../iqTypes';

// ── Utilities ──
function shuffle<T>(a: T[]): T[] {
    const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[b[i], b[j]] = [b[j], b[i]]; } return b;
}
function randInt(min: number, max: number): number { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
function gw(correct: number, count: number): number[] {
    const s = new Set<number>();
    [correct + 1, correct - 1, correct + 5, correct - 5, correct + 10, correct * 2, Math.floor(correct / 2)].forEach(v => { if (v > 0 && v !== correct) s.add(v); });
    while (s.size < count) { const r = correct + randInt(-15, 15); if (r > 0 && r !== correct) s.add(r); }
    return [...s].slice(0, count);
}

type Difficulty = 'easy' | 'medium' | 'hard';
const DOMAINS: IQDomain[] = ['pattern_recognition', 'logical_reasoning', 'numerical_ability', 'spatial_reasoning', 'verbal_intelligence'];
const DOMAIN_META: Record<IQDomain, { category: string; icon: string; prefix: string }> = {
    pattern_recognition: { category: 'Pattern Recognition', icon: 'grid_view', prefix: 'pr' },
    logical_reasoning: { category: 'Logical Reasoning', icon: 'psychology', prefix: 'lr' },
    numerical_ability: { category: 'Numerical Ability', icon: 'calculate', prefix: 'na' },
    spatial_reasoning: { category: 'Spatial Reasoning', icon: 'view_in_ar', prefix: 'sr' },
    verbal_intelligence: { category: 'Verbal Intelligence', icon: 'menu_book', prefix: 'vi' },
};

function getDifficulty(questionNumber: number): Difficulty {
    if (questionNumber <= 5) return 'easy';
    if (questionNumber <= 15) return 'medium';
    return 'hard';
}

function makeRawQ(domain: IQDomain, id: string, diff: Difficulty, correctAnswer: string, wrongs: string[], en: [string, string], hi: [string, string], kn: [string, string]): IQQuestionRaw {
    const allOpts = [correctAnswer, ...wrongs.slice(0, 3)];
    const shuffled = shuffle(allOpts);
    return {
        id, domain, category: DOMAIN_META[domain].category, categoryIcon: DOMAIN_META[domain].icon,
        difficulty: diff, timeLimit: 60, correctOptionIndex: shuffled.indexOf(correctAnswer),
        translations: {
            en: { title: en[0], description: en[1], options: shuffled },
            hi: { title: hi[0], description: hi[1], options: shuffled },
            kn: { title: kn[0], description: kn[1], options: shuffled },
        },
    };
}

function makeStaticQ(domain: IQDomain, id: string, diff: Difficulty, ci: number, en: [string, string, string[]], hi: [string, string, string[]], kn: [string, string, string[]]): IQQuestionRaw {
    const indices = [0, 1, 2, 3];
    const shuffled = shuffle(indices);
    return {
        id, domain, category: DOMAIN_META[domain].category, categoryIcon: DOMAIN_META[domain].icon,
        difficulty: diff, timeLimit: 60, correctOptionIndex: shuffled.indexOf(ci),
        translations: {
            en: { title: en[0], description: en[1], options: shuffled.map(i => en[2][i]) },
            hi: { title: hi[0], description: hi[1], options: shuffled.map(i => hi[2][i]) },
            kn: { title: kn[0], description: kn[1], options: shuffled.map(i => kn[2][i]) },
        },
    };
}

// ── Pattern Recognition Generators ──
function genPattern(id: string, diff: Difficulty): IQQuestionRaw {
    const type = randInt(0, diff === 'easy' ? 2 : diff === 'medium' ? 5 : 8);
    let seq: number[], next: number;
    if (type === 0) { // Arithmetic
        const start = randInt(1, 20); const delta = randInt(2, 12);
        seq = []; let v = start; for (let i = 0; i < 5; i++) { seq.push(v); v += delta; } next = v;
    } else if (type === 1) { // Geometric
        const start = randInt(1, 5); const factor = randInt(2, 4);
        seq = []; let v = start; for (let i = 0; i < 5; i++) { seq.push(v); v *= factor; } next = v;
    } else if (type === 2) { // Incremental add
        const start = randInt(1, 10); let delta = randInt(1, 4);
        seq = [start]; let v = start; for (let i = 1; i < 5; i++) { v += delta; seq.push(v); delta++; } next = v + delta;
    } else if (type === 3) { // Squares
        const s = randInt(1, 15); seq = []; for (let i = s; i < s + 5; i++) seq.push(i * i); next = (s + 5) ** 2;
    } else if (type === 4) { // Fibonacci-like
        const a = randInt(1, 5); const b = randInt(1, 5);
        seq = [a, b]; for (let i = 2; i < 5; i++) seq.push(seq[i - 1] + seq[i - 2]); next = seq[4] + seq[3];
    } else if (type === 5) { // Powers of 2
        const e = randInt(0, 6); seq = []; for (let i = e; i < e + 5; i++) seq.push(2 ** i); next = 2 ** (e + 5);
    } else if (type === 6) { // Cubes
        const s = randInt(1, 8); seq = []; for (let i = s; i < s + 4; i++) seq.push(i ** 3); next = (s + 4) ** 3;
    } else if (type === 7) { // Triangular
        const s = randInt(1, 10); seq = []; for (let n = s; n < s + 5; n++) seq.push((n * (n + 1)) / 2); next = ((s + 5) * (s + 6)) / 2;
    } else { // Alternating add/mul
        const start = randInt(2, 6); const add = randInt(2, 4); const mul = randInt(2, 3);
        seq = [start]; let v = start; for (let i = 1; i < 5; i++) { v = i % 2 === 1 ? v + add : v * mul; seq.push(v); } next = 5 % 2 === 1 ? v + add : v * mul;
    }
    const desc = seq.join(', ') + ', ?';
    const wrongs = gw(next, 3).map(String);
    return makeRawQ('pattern_recognition', id, diff, String(next), wrongs,
        ['What comes next in the sequence?', desc],
        ['अनुक्रम में अगला क्या आएगा?', desc],
        ['ಅನುಕ್ರಮದಲ್ಲಿ ಮುಂದಿನದು ಏನು?', desc]);
}

// ── Numerical Generators ──
function genNumerical(id: string, diff: Difficulty): IQQuestionRaw {
    const type = randInt(0, diff === 'easy' ? 3 : diff === 'medium' ? 7 : 8);
    if (type === 0) { // Percentage
        const pct = pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 75]); const val = randInt(100, 1000);
        const ans = Math.round(pct * val / 100);
        return makeRawQ('numerical_ability', id, diff, String(ans), gw(ans, 3).map(String),
            [`What is ${pct}% of ${val}?`, 'Calculate the percentage.'],
            [`${val} का ${pct}% क्या है?`, 'प्रतिशत निकालें।'],
            [`${val} ರ ${pct}% ಎಷ್ಟು?`, 'ಶೇಕಡಾವಾರು ಲೆಕ್ಕ ಹಾಕಿ.']);
    } else if (type === 1) { // Square root
        const n = pick([4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400, 441, 484, 529, 576, 625, 676, 729, 784, 841, 900]);
        const ans = Math.round(Math.sqrt(n));
        return makeRawQ('numerical_ability', id, diff, String(ans), gw(ans, 3).map(String),
            [`What is √${n}?`, 'Find the square root.'],
            [`√${n} क्या है?`, 'वर्गमूल ज्ञात करें।'],
            [`√${n} ಎಷ್ಟು?`, 'ವರ್ಗಮೂಲ ಕಂಡುಹಿಡಿಯಿರಿ.']);
    } else if (type === 2) { // Discount
        const orig = randInt(3, 50) * 100; const disc = pick([5, 8, 10, 12, 15, 20, 25, 30, 35, 40, 50]);
        const ans = orig - Math.round(orig * disc / 100);
        return makeRawQ('numerical_ability', id, diff, `₹${ans}`, gw(ans, 3).map(v => `₹${v}`),
            [`Original ₹${orig}, ${disc}% off. Final price?`, 'Calculate discounted price.'],
            [`मूल ₹${orig}, ${disc}% छूट। अंतिम कीमत?`, 'छूट के बाद कीमत निकालें।'],
            [`ಮೂಲ ₹${orig}, ${disc}% ರಿಯಾಯಿತಿ. ಅಂತಿಮ ಬೆಲೆ?`, 'ರಿಯಾಯಿತಿ ಬೆಲೆ ಲೆಕ್ಕ ಹಾಕಿ.']);
    } else if (type === 3) { // Speed
        const d = randInt(2, 50) * 10; const t = randInt(1, 10);
        const ans = d / t;
        return makeRawQ('numerical_ability', id, diff, `${ans} km/h`, gw(ans, 3).map(v => `${v} km/h`),
            [`Distance ${d} km in ${t} hours. Speed?`, 'Speed = Distance/Time'],
            [`${d} km ${t} घंटों में। गति?`, 'गति = दूरी/समय'],
            [`${d} km ${t} ಗಂಟೆಗಳಲ್ಲಿ. ವೇಗ?`, 'ವೇಗ = ದೂರ/ಸಮಯ']);
    } else if (type === 4) { // Power
        const base = randInt(2, 12); const exp = randInt(2, base <= 3 ? 5 : 3);
        const ans = Math.pow(base, exp);
        return makeRawQ('numerical_ability', id, diff, String(ans), gw(ans, 3).map(String),
            [`What is ${base}^${exp}?`, 'Calculate the power.'],
            [`${base}^${exp} क्या है?`, 'घात निकालें।'],
            [`${base}^${exp} ಎಷ್ಟು?`, 'ಘಾತ ಲೆಕ್ಕ ಹಾಕಿ.']);
    } else if (type === 5) { // LCM
        const a = randInt(4, 30); const b = randInt(4, 30);
        const gcd = (x: number, y: number): number => y === 0 ? x : gcd(y, x % y);
        const ans = (a * b) / gcd(a, b);
        return makeRawQ('numerical_ability', id, diff, String(ans), gw(ans, 3).map(String),
            [`What is the LCM of ${a} and ${b}?`, 'Find the Least Common Multiple.'],
            [`${a} और ${b} का LCM क्या है?`, 'लघुत्तम समापवर्त्य ज्ञात करें।'],
            [`${a} ಮತ್ತು ${b} ರ LCM ಎಷ್ಟು?`, 'ಕನಿಷ್ಠ ಸಾಮಾನ್ಯ ಗುಣಕ ಕಂಡುಹಿಡಿಯಿರಿ.']);
    } else if (type === 6) { // GCD
        const a = randInt(10, 80); const b = randInt(10, 80);
        const gcd = (x: number, y: number): number => y === 0 ? x : gcd(y, x % y);
        const ans = gcd(a, b);
        return makeRawQ('numerical_ability', id, diff, String(ans), gw(ans, 3).map(String),
            [`What is the GCD of ${a} and ${b}?`, 'Find the Greatest Common Divisor.'],
            [`${a} और ${b} का GCD क्या है?`, 'महत्तम समापवर्तक ज्ञात करें।'],
            [`${a} ಮತ್ತು ${b} ರ GCD ಎಷ್ಟು?`, 'ಮಹತ್ತಮ ಸಾಮಾನ್ಯ ಭಾಜಕ ಕಂಡುಹಿಡಿಯಿರಿ.']);
    } else if (type === 7) { // Simple interest
        const p = randInt(1, 20) * 500; const r = randInt(3, 15); const t = randInt(1, 5);
        const ans = p * r * t / 100;
        return makeRawQ('numerical_ability', id, diff, `₹${ans}`, gw(ans, 3).map(v => `₹${v}`),
            [`Simple Interest on ₹${p} at ${r}% for ${t} years?`, 'SI = P×R×T/100'],
            [`₹${p} पर ${r}% की दर से ${t} वर्षों का साधारण ब्याज?`, 'SI = P×R×T/100'],
            [`₹${p} ಮೇಲೆ ${r}% ದರದಲ್ಲಿ ${t} ವರ್ಷಗಳ ಸರಳ ಬಡ್ಡಿ?`, 'SI = P×R×T/100']);
    } else { // Ratio
        const a = randInt(1, 9); const b = randInt(1, 9); const total = randInt(5, 50) * 10;
        const ans = Math.round(a * total / (a + b));
        return makeRawQ('numerical_ability', id, diff, String(ans), gw(ans, 3).map(String),
            [`Ratio ${a}:${b}, total ${total}. First part?`, 'Use ratio formula.'],
            [`अनुपात ${a}:${b}, कुल ${total}। पहला भाग?`, 'अनुपात सूत्र उपयोग करें।'],
            [`ಅನುಪಾತ ${a}:${b}, ಒಟ್ಟು ${total}. ಮೊದಲ ಭಾಗ?`, 'ಅನುಪಾತ ಸೂತ್ರ ಬಳಸಿ.']);
    }
}

// ── Logical Reasoning (word-value is infinite, rest from pools) ──
const WORDS_POOL = ['CAT', 'DOG', 'SUN', 'MOON', 'STAR', 'TREE', 'RAIN', 'WIND', 'FIRE', 'LAKE', 'HILL', 'ROSE', 'GOLD', 'IRON', 'BIRD', 'FISH', 'LION', 'BEAR', 'DEER', 'WOLF', 'HAWK', 'DOVE', 'SWAN', 'CROW', 'LAMP', 'DOOR', 'BELL', 'DRUM', 'FLAG', 'SHIP', 'BOAT', 'ROAD', 'CITY', 'FARM', 'BOOK', 'RING', 'COIN', 'DICE', 'PEN', 'INK', 'CUP', 'JAR', 'BOX', 'BAG', 'HAT', 'MAP', 'NET', 'KEY', 'PIN', 'FAN', 'AXE', 'SAW', 'RUG', 'MAT', 'POT', 'PAN', 'JUG', 'TAP', 'OAK', 'ELM', 'FIG', 'YAM', 'OAT', 'RYE', 'PEA', 'NUT', 'GUM', 'WAX', 'TAR', 'DYE', 'ORE', 'GAS', 'OIL', 'ASH', 'MUD', 'ICE', 'FOG', 'DEW', 'DAM', 'BAY', 'DEN', 'HUT', 'INN', 'SPA', 'ZOO', 'GYM', 'LAB', 'PIT', 'TIP', 'JAB', 'ARM', 'LEG', 'EAR', 'EYE', 'JAW', 'RIB', 'HIP', 'TOE', 'LIP'];
function wordVal(w: string): number { return [...w.toUpperCase()].reduce((s, c) => s + c.charCodeAt(0) - 64, 0); }

const ANALOGIES_POOL: [string, string[], string, string[], string, string[]][] = [
    ['Pen:Writer :: Brush:?', ['Painter', 'Teacher', 'Doctor', 'Farmer'], 'कलम:लेखक :: ब्रश:?', ['चित्रकार', 'शिक्षक', 'डॉक्टर', 'किसान'], 'ಪೆನ್:ಬರಹಗಾರ :: ಬ್ರಷ್:?', ['ಚಿತ್ರಕಾರ', 'ಶಿಕ್ಷಕ', 'ವೈದ್ಯ', 'ರೈತ']],
    ['Eye:See :: Ear:?', ['Hear', 'Sound', 'Nose', 'Music'], 'आंख:देखना :: कान:?', ['सुनना', 'आवाज़', 'नाक', 'संगीत'], 'ಕಣ್ಣು:ನೋಡು :: ಕಿವಿ:?', ['ಕೇಳು', 'ಶಬ್ದ', 'ಮೂಗು', 'ಸಂಗೀತ']],
    ['Book:Library :: Car:?', ['Garage', 'Road', 'Engine', 'Wheel'], 'किताब:पुस्तकालय :: कार:?', ['गैरेज', 'सड़क', 'इंजन', 'पहिया'], 'ಪುಸ್ತಕ:ಗ್ರಂಥಾಲಯ :: ಕಾರು:?', ['ಗ್ಯಾರೇಜ್', 'ರಸ್ತೆ', 'ಎಂಜಿನ್', 'ಚಕ್ರ']],
    ['Fish:Water :: Bird:?', ['Sky', 'Tree', 'Nest', 'Cage'], 'मछली:पानी :: पक्षी:?', ['आकाश', 'पेड़', 'घोंसला', 'पिंजरा'], 'ಮೀನು:ನೀರು :: ಪಕ್ಷಿ:?', ['ಆಕಾಶ', 'ಮರ', 'ಗೂಡು', 'ಪಂಜರ']],
    ['Shoe:Foot :: Glove:?', ['Hand', 'Head', 'Arm', 'Leg'], 'जूता:पैर :: दस्ताना:?', ['हाथ', 'सिर', 'बांह', 'टांग'], 'ಶೂ:ಪಾದ :: ಗ್ಲೌಸ್:?', ['ಕೈ', 'ತಲೆ', 'ತೋಳು', 'ಕಾಲು']],
    ['Puppy:Dog :: Kitten:?', ['Cat', 'Rat', 'Rabbit', 'Goat'], 'पिल्ला:कुत्ता :: बिल्ली का बच्चा:?', ['बिल्ली', 'चूहा', 'खरगोश', 'बकरी'], 'ನಾಯಿಮರಿ:ನಾಯಿ :: ಬೆಕ್ಕಿನಮರಿ:?', ['ಬೆಕ್ಕು', 'ಇಲಿ', 'ಮೊಲ', 'ಆಡು']],
    ['Cow:Calf :: Horse:?', ['Foal', 'Pup', 'Cub', 'Lamb'], 'गाय:बछड़ा :: घोड़ा:?', ['बछेड़ा', 'पिल्ला', 'शावक', 'मेमना'], 'ಹಸು:ಕರು :: ಕುದುರೆ:?', ['ಮರಿಕುದುರೆ', 'ನಾಯಿಮರಿ', 'ಮರಿ', 'ಕುರಿಮರಿ']],
    ['Seed:Tree :: Egg:?', ['Bird', 'Nest', 'Shell', 'Feather'], 'बीज:पेड़ :: अंडा:?', ['पक्षी', 'घोंसला', 'खोल', 'पंख'], 'ಬೀಜ:ಮರ :: ಮೊಟ್ಟೆ:?', ['ಪಕ್ಷಿ', 'ಗೂಡು', 'ಚಿಪ್ಪು', 'ಗರಿ']],
    ['Cold:Winter :: Hot:?', ['Summer', 'Rain', 'Spring', 'Autumn'], 'ठंड:सर्दी :: गर्मी:?', ['ग्रीष्म', 'बरसात', 'बसंत', 'पतझड़'], 'ಚಳಿ:ಚಳಿಗಾಲ :: ಬಿಸಿ:?', ['ಬೇಸಿಗೆ', 'ಮಳೆ', 'ವಸಂತ', 'ಶರತ್ಕಾಲ']],
    ['Nose:Smell :: Tongue:?', ['Taste', 'Touch', 'Hear', 'See'], 'नाक:गंध :: जीभ:?', ['स्वाद', 'स्पर्श', 'सुनना', 'देखना'], 'ಮೂಗು:ವಾಸನೆ :: ನಾಲಿಗೆ:?', ['ರುಚಿ', 'ಸ್ಪರ್ಶ', 'ಕೇಳು', 'ನೋಡು']],
    ['Doctor:Hospital :: Chef:?', ['Kitchen', 'Medicine', 'School', 'Garden'], 'डॉक्टर:अस्पताल :: शेफ:?', ['रसोई', 'दवा', 'स्कूल', 'बगीचा'], 'ವೈದ್ಯ:ಆಸ್ಪತ್ರೆ :: ಅಡುಗೆಯ:?', ['ಅಡುಗೆಮನೆ', 'ಔಷಧ', 'ಶಾಲೆ', 'ತೋಟ']],
    ['Hammer:Nail :: Screwdriver:?', ['Screw', 'Wood', 'Metal', 'Bolt'], 'हथौड़ा:कील :: पेचकस:?', ['पेच', 'लकड़ी', 'धातु', 'बोल्ट'], 'ಸುತ್ತಿಗೆ:ಮೊಳೆ :: ಸ್ಕ್ರೂಡ್ರೈವರ್:?', ['ಸ್ಕ್ರೂ', 'ಮರ', 'ಲೋಹ', 'ಬೋಲ್ಟ್']],
];

function genLogical(id: string, diff: Difficulty): IQQuestionRaw {
    const type = randInt(0, 2);
    if (type === 0) { // Word value (infinite)
        const word = pick(WORDS_POOL);
        const ans = wordVal(word);
        const wrongs = [ans + 3, ans - 2, ans + 7].filter(x => x > 0 && x !== ans);
        while (wrongs.length < 3) wrongs.push(ans + wrongs.length + 5);
        const allOpts = [String(ans), ...wrongs.slice(0, 3).map(String)];
        const shuffled = shuffle(allOpts);
        return {
            id, domain: 'logical_reasoning', category: 'Logical Reasoning', categoryIcon: 'psychology',
            difficulty: diff, timeLimit: 60, correctOptionIndex: shuffled.indexOf(String(ans)),
            translations: {
                en: { title: `If A=1, B=2...Z=26, what is the value of "${word}"?`, description: 'Sum all letter values.', options: shuffled },
                hi: { title: `यदि A=1, B=2...Z=26 हो, तो "${word}" का मान क्या है?`, description: 'सभी अक्षरों के मान जोड़ें।', options: shuffled },
                kn: { title: `A=1, B=2...Z=26 ಆಗಿದ್ದರೆ, "${word}" ನ ಮೌಲ್ಯ ಏನು?`, description: 'ಎಲ್ಲಾ ಅಕ್ಷರ ಮೌಲ್ಯಗಳನ್ನು ಸೇರಿಸಿ.', options: shuffled },
            },
        };
    } else if (type === 1) { // Analogy from pool
        const [enT, enO, hiT, hiO, knT, knO] = pick(ANALOGIES_POOL);
        return makeStaticQ('logical_reasoning', id, diff, 0, [enT, 'Find the relationship.', enO], [hiT, 'संबंध खोजें।', hiO], [knT, 'ಸಂಬಂಧ ಕಂಡುಹಿಡಿಯಿರಿ.', knO]);
    } else { // Ranking (parametric)
        const pos1 = randInt(2, 15); const pos2 = randInt(2, 15); const total = pos1 + pos2 - 1;
        return makeRawQ('logical_reasoning', id, diff, String(total), gw(total, 3).map(String),
            [`Ram is ${pos1}th from front, ${pos2}th from back. Total people?`, 'Position from front + back - 1'],
            [`राम आगे से ${pos1}वां, पीछे से ${pos2}वां। कुल लोग?`, 'आगे + पीछे - 1'],
            [`ರಾಮ್ ಮುಂದಿನಿಂದ ${pos1}ನೇ, ಹಿಂದಿನಿಂದ ${pos2}ನೇ. ಒಟ್ಟು?`, 'ಮುಂದೆ + ಹಿಂದೆ - 1']);
    }
}

// ── Spatial Reasoning ──
const SHAPES: [string, number, number, number, string, string][] = [
    ['Cube', 6, 12, 8, 'घन', 'ಘನ'], ['Tetrahedron', 4, 6, 4, 'चतुष्फलक', 'ಚತುರ್ಮುಖಿ'],
    ['Octahedron', 8, 12, 6, 'अष्टफलक', 'ಅಷ್ಟಮುಖಿ'], ['Triangular Prism', 5, 9, 6, 'त्रिभुजाकार प्रिज्म', 'ತ್ರಿಕೋನ ಪ್ರಿಸಂ'],
    ['Square Pyramid', 5, 8, 5, 'वर्ग पिरामिड', 'ಚೌಕ ಪಿರಮಿಡ್'], ['Hexagonal Prism', 8, 18, 12, 'षट्भुजीय प्रिज्म', 'ಷಡ್ಭುಜ ಪ್ರಿಸಂ'],
];

function genSpatial(id: string, diff: Difficulty): IQQuestionRaw {
    const type = randInt(0, 3);
    if (type === 0) { // Area
        const l = randInt(2, 25); const w = randInt(2, 25); const area = l * w;
        return makeRawQ('spatial_reasoning', id, diff, String(area), gw(area, 3).map(String),
            [`Area of rectangle ${l}×${w}?`, 'Area = length × width'],
            [`आयत ${l}×${w} का क्षेत्रफल?`, 'क्षेत्रफल = लंबाई × चौड़ाई'],
            [`ಆಯತ ${l}×${w} ರ ವಿಸ್ತೀರ್ಣ?`, 'ವಿಸ್ತೀರ್ಣ = ಉದ್ದ × ಅಗಲ']);
    } else if (type === 1) { // Perimeter
        const l = randInt(2, 25); const w = randInt(2, 25); const perim = 2 * (l + w);
        return makeRawQ('spatial_reasoning', id, diff, String(perim), gw(perim, 3).map(String),
            [`Perimeter of rectangle ${l}×${w}?`, 'P = 2(l+w)'],
            [`आयत ${l}×${w} का परिमाप?`, 'P = 2(l+w)'],
            [`ಆಯತ ${l}×${w} ರ ಸುತ್ತಳತೆ?`, 'P = 2(l+w)']);
    } else if (type === 2) { // Clock angle
        const h = randInt(1, 12); const m = pick([0, 15, 30, 45]);
        const hAngle = (h % 12) * 30 + m * 0.5; const mAngle = m * 6;
        const diff2 = Math.abs(hAngle - mAngle); const ans = Math.min(diff2, 360 - diff2);
        return makeRawQ('spatial_reasoning', id, diff, `${ans}°`, [`${ans + 30}°`, `${Math.abs(ans - 45)}°`, `${ans + 60}°`],
            [`Clock shows ${h}:${m < 10 ? '0' + m : m}. Angle between hands?`, 'Calculate the angle.'],
            [`घड़ी ${h}:${m < 10 ? '0' + m : m} दिखाती है। सुइयों के बीच कोण?`, 'कोण की गणना करें।'],
            [`ಗಡಿಯಾರ ${h}:${m < 10 ? '0' + m : m} ತೋರಿಸುತ್ತದೆ. ಮುಳ್ಳುಗಳ ನಡುವಿನ ಕೋನ?`, 'ಕೋನ ಲೆಕ್ಕ ಹಾಕಿ.']);
    } else { // Shape properties
        const shape = pick(SHAPES);
        const prop = randInt(0, 2); // 0=faces, 1=edges, 2=vertices
        const ans = shape[prop + 1];
        const label = ['faces', 'edges', 'vertices'][prop];
        const labelHi = ['फलक', 'किनारे', 'शीर्ष'][prop];
        const labelKn = ['ಮುಖಗಳು', 'ಅಂಚುಗಳು', 'ಶೃಂಗಗಳು'][prop];
        return makeRawQ('spatial_reasoning', id, diff, String(ans), gw(ans, 3).map(String),
            [`How many ${label} does a ${shape[0]} have?`, `Count the ${label}.`],
            [`${shape[4]} के कितने ${labelHi} हैं?`, `${labelHi} गिनें।`],
            [`${shape[5]} ಎಷ್ಟು ${labelKn} ಹೊಂದಿದೆ?`, `${labelKn} ಎಣಿಸಿ.`]);
    }
}

// ── Verbal Intelligence (from rich pools) ──
const ANTONYMS: [string, string, string, string, string][] = [
    ['Brave', 'Cowardly', 'Heroic', 'Valiant', 'Bold'],
    ['Genuine', 'Fake', 'Real', 'Authentic', 'True'],
    ['Expand', 'Contract', 'Grow', 'Enlarge', 'Widen'],
    ['Create', 'Destroy', 'Make', 'Build', 'Form'],
    ['Calm', 'Agitated', 'Peaceful', 'Serene', 'Quiet'],
    ['Polite', 'Rude', 'Courteous', 'Gentle', 'Mannered'],
    ['Simple', 'Complex', 'Easy', 'Plain', 'Basic'],
    ['Accept', 'Reject', 'Take', 'Receive', 'Agree'],
    ['Ancient', 'Modern', 'Old', 'Historic', 'Antique'],
    ['Abundant', 'Scarce', 'Plentiful', 'Ample', 'Rich'],
    ['Triumph', 'Defeat', 'Victory', 'Success', 'Win'],
    ['Generous', 'Stingy', 'Kind', 'Giving', 'Liberal'],
];

const SYNONYMS: [string, string, string, string, string][] = [
    ['Diligent', 'Hardworking', 'Lazy', 'Careless', 'Idle'],
    ['Enormous', 'Huge', 'Tiny', 'Small', 'Minute'],
    ['Jubilant', 'Ecstatic', 'Sad', 'Gloomy', 'Depressed'],
    ['Vivid', 'Bright', 'Dull', 'Dark', 'Faded'],
    ['Meticulous', 'Careful', 'Sloppy', 'Careless', 'Hasty'],
    ['Reluctant', 'Hesitant', 'Eager', 'Willing', 'Ready'],
    ['Candid', 'Honest', 'Deceitful', 'Tricky', 'Sly'],
    ['Eloquent', 'Articulate', 'Silent', 'Mumbly', 'Quiet'],
];

function genVerbal(id: string, diff: Difficulty): IQQuestionRaw {
    const type = randInt(0, 1);
    if (type === 0) { // Antonym
        const [w, ans, w1, w2, w3] = pick(ANTONYMS);
        return makeStaticQ('verbal_intelligence', id, diff, 0,
            [`Opposite of "${w}"?`, 'Find the antonym.', [ans, w1, w2, w3]],
            [`"${w}" का विपरीत?`, 'विलोम शब्द खोजें।', [ans, w1, w2, w3]],
            [`"${w}" ನ ವిರುದ್ಧ?`, 'ವಿರುದ್ಧಾರ್ಥ ಕಂಡುಹಿಡಿಯಿರಿ.', [ans, w1, w2, w3]]);
    } else { // Synonym
        const [w, ans, w1, w2, w3] = pick(SYNONYMS);
        return makeStaticQ('verbal_intelligence', id, diff, 0,
            [`Word most similar to "${w}"?`, 'Find the synonym.', [ans, w1, w2, w3]],
            [`"${w}" का समानार्थी?`, 'समानार्थी शब्द खोजें।', [ans, w1, w2, w3]],
            [`"${w}" ಗೆ ಸಮಾನಾರ್ಥ?`, 'ಸಮಾನಾರ್ಥ ಕಂಡುಹಿಡಿಯಿರಿ.', [ans, w1, w2, w3]]);
    }
}

// ── Main Export ──
const GENERATORS: Record<IQDomain, (id: string, diff: Difficulty) => IQQuestionRaw> = {
    pattern_recognition: genPattern,
    logical_reasoning: genLogical,
    numerical_ability: genNumerical,
    spatial_reasoning: genSpatial,
    verbal_intelligence: genVerbal,
};

export function generateNextIQQuestion(questionNumber: number): IQQuestion {
    const domain = DOMAINS[questionNumber % DOMAINS.length]; // Cycle through domains evenly
    const diff = getDifficulty(questionNumber);
    const prefix = DOMAIN_META[domain].prefix;
    const id = `${prefix}${String(questionNumber).padStart(4, '0')}`;
    const raw = GENERATORS[domain](id, diff);
    return { ...raw, number: questionNumber };
}
