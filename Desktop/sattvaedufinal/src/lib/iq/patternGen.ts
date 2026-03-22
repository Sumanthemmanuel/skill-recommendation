import type { IQQuestionRaw } from '../iqTypes';

const DOMAIN = 'pattern_recognition' as const;
const CATEGORY = 'Pattern Recognition' as const;
const CATEGORY_ICON = 'grid_view' as const;
type Difficulty = 'easy' | 'medium' | 'hard';

function shuffle<T>(array: T[]): T[] {
    const a = [...array];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function generateWrongs(correct: number, count: number): number[] {
    const wrongSet = new Set<number>();
    const offsets = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 7, 8, 10, -7, -8, -10];
    for (const offset of offsets) {
        if (wrongSet.size >= count) break;
        const candidate = correct + offset;
        if (candidate > 0 && candidate !== correct) wrongSet.add(candidate);
    }
    while (wrongSet.size < count) {
        const rnd = correct + Math.floor(Math.random() * 20) - 10;
        if (rnd > 0 && rnd !== correct) wrongSet.add(rnd);
    }
    return Array.from(wrongSet).slice(0, count);
}

function createQuestion(id: string, difficulty: Difficulty, sequence: number[], nextTerm: number, wrongs: number[]): IQQuestionRaw {
    const allOptions = [String(nextTerm), ...wrongs.map(String)];
    const shuffled = shuffle(allOptions);
    const correctIndex = shuffled.indexOf(String(nextTerm));
    const seqDisplay = sequence.join(', ') + ', ?';
    return {
        id, domain: DOMAIN, category: CATEGORY, categoryIcon: CATEGORY_ICON,
        difficulty, timeLimit: 60, correctOptionIndex: correctIndex,
        translations: {
            en: { title: 'What comes next in the sequence?', description: seqDisplay, options: shuffled },
            hi: { title: 'अनुक्रम में अगला क्या आएगा?', description: seqDisplay, options: shuffled },
            kn: { title: 'ಅನುಕ್ರಮದಲ್ಲಿ ಮುಂದಿನದು ಏನು?', description: seqDisplay, options: shuffled },
        },
    };
}

function geometricSeq(start: number, factor: number, length: number) {
    const seq: number[] = []; let val = start;
    for (let i = 0; i < length; i++) { seq.push(val); val *= factor; }
    return { seq, next: val };
}
function arithmeticSeq(start: number, delta: number, length: number) {
    const seq: number[] = []; let val = start;
    for (let i = 0; i < length; i++) { seq.push(val); val += delta; }
    return { seq, next: val };
}
function squareSeq(start: number, length: number) {
    const seq: number[] = [];
    for (let i = start; i < start + length; i++) seq.push(i * i);
    return { seq, next: (start + length) ** 2 };
}
function cubeSeq(start: number, length: number) {
    const seq: number[] = [];
    for (let i = start; i < start + length; i++) seq.push(i ** 3);
    return { seq, next: (start + length) ** 3 };
}
function fibonacciLikeSeq(a: number, b: number, length: number) {
    const seq = [a, b];
    for (let i = 2; i < length; i++) seq.push(seq[i - 1] + seq[i - 2]);
    return { seq, next: seq[seq.length - 1] + seq[seq.length - 2] };
}
function triangularSeq(start: number, length: number) {
    const seq: number[] = [];
    for (let n = start; n < start + length; n++) seq.push((n * (n + 1)) / 2);
    const nextN = start + length;
    return { seq, next: (nextN * (nextN + 1)) / 2 };
}
function powerOfTwoSeq(startExp: number, length: number) {
    const seq: number[] = [];
    for (let e = startExp; e < startExp + length; e++) seq.push(2 ** e);
    return { seq, next: 2 ** (startExp + length) };
}
function primeSeq(startIndex: number, length: number) {
    const isPrime = (n: number): boolean => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
    const primes: number[] = [];
    for (let c = 2; primes.length < startIndex + length + 1; c++) { if (isPrime(c)) primes.push(c); }
    return { seq: primes.slice(startIndex, startIndex + length), next: primes[startIndex + length] };
}
function factorialSeq(startN: number, length: number) {
    const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
    const seq: number[] = [];
    for (let n = startN; n < startN + length; n++) seq.push(fact(n));
    return { seq, next: fact(startN + length) };
}
function alternatingAddMulSeq(start: number, add: number, mul: number, length: number) {
    const seq: number[] = [start]; let val = start;
    for (let i = 1; i < length; i++) { val = i % 2 === 1 ? val + add : val * mul; seq.push(val); }
    return { seq, next: length % 2 === 1 ? val + add : val * mul };
}
function incrementalAddSeq(start: number, firstDelta: number, length: number) {
    const seq: number[] = [start]; let val = start; let delta = firstDelta;
    for (let i = 1; i < length; i++) { val += delta; seq.push(val); delta++; }
    return { seq, next: val + delta };
}

export function generatePatternQuestions(): IQQuestionRaw[] {
    const questions: IQQuestionRaw[] = [];
    let idCounter = 1;
    function add(difficulty: Difficulty, gen: () => { seq: number[]; next: number }[]) {
        for (const { seq, next } of gen()) {
            const id = `pr${String(idCounter++).padStart(3, '0')}`;
            questions.push(createQuestion(id, difficulty, seq, next, generateWrongs(next, 3)));
        }
    }
    // Easy
    add('easy', () => {
        const list: { seq: number[]; next: number }[] = [];
        for (const mul of [2, 3, 4, 5]) for (const s of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) list.push(geometricSeq(s, mul, 5));
        for (const d of [3, 5, 7, 9, 11]) for (const s of [1, 2, 4, 6, 10]) list.push(arithmeticSeq(s, d, 5));
        return list;
    });
    // Medium
    add('medium', () => {
        const list: { seq: number[]; next: number }[] = [];
        for (let s = 1; s <= 10; s++) list.push(squareSeq(s, 5));
        for (const [a, b] of [[1, 1], [2, 1], [1, 3], [2, 3], [3, 5], [1, 4], [2, 5], [3, 7], [4, 3], [5, 2]] as [number, number][]) list.push(fibonacciLikeSeq(a, b, 6));
        for (let e = 0; e <= 5; e++) list.push(powerOfTwoSeq(e, 5));
        for (const s of [1, 2, 3, 5, 10]) for (const d of [2, 3, 4]) list.push(incrementalAddSeq(s, d, 5));
        return list;
    });
    // Hard
    add('hard', () => {
        const list: { seq: number[]; next: number }[] = [];
        for (let s = 1; s <= 6; s++) list.push(cubeSeq(s, 4));
        for (let s = 1; s <= 8; s++) list.push(triangularSeq(s, 5));
        for (let si = 0; si <= 2; si++) list.push(primeSeq(si, 5));
        for (let sn = 1; sn <= 4; sn++) list.push(factorialSeq(sn, 4));
        for (const [s, a, m] of [[2, 2, 2], [3, 2, 2], [1, 3, 3], [4, 2, 2], [5, 3, 3]] as [number, number, number][]) list.push(alternatingAddMulSeq(s, a, m, 5));
        return list;
    });
    return questions;
}
