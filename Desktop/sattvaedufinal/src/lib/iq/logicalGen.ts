import type { IQQuestionRaw } from '../iqTypes';

const DOMAIN = 'logical_reasoning' as const;
const CATEGORY = 'Logical Reasoning' as const;
const ICON = 'psychology' as const;
type Difficulty = 'easy' | 'medium' | 'hard';

function shuffle<T>(a: T[]): T[] {
    const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[b[i], b[j]] = [b[j], b[i]]; } return b;
}

function makeQ(id: string, d: Difficulty, ci: number, en: [string, string, string[]], hi: [string, string, string[]], kn: [string, string, string[]]): IQQuestionRaw {
    // Shuffle options and track correct index
    const indices = [0, 1, 2, 3];
    const shuffled = shuffle(indices);
    const newCorrect = shuffled.indexOf(ci);
    return {
        id, domain: DOMAIN, category: CATEGORY, categoryIcon: ICON, difficulty: d, timeLimit: 60,
        correctOptionIndex: newCorrect,
        translations: {
            en: { title: en[0], description: en[1], options: shuffled.map(i => en[2][i]) },
            hi: { title: hi[0], description: hi[1], options: shuffled.map(i => hi[2][i]) },
            kn: { title: kn[0], description: kn[1], options: shuffled.map(i => kn[2][i]) },
        },
    };
}

// Letter-value coding: A=1..Z=26
function wordVal(w: string): number { return [...w.toUpperCase()].reduce((s, c) => s + c.charCodeAt(0) - 64, 0); }

function codeQ(id: string, word: string): IQQuestionRaw {
    const ans = wordVal(word);
    const wrongs = [ans + 3, ans - 2, ans + 7].filter(x => x > 0 && x !== ans);
    while (wrongs.length < 3) wrongs.push(ans + wrongs.length + 1);
    const allOpts = [String(ans), ...wrongs.slice(0, 3).map(String)];
    const shuffled = shuffle(allOpts);
    return {
        id, domain: DOMAIN, category: CATEGORY, categoryIcon: ICON, difficulty: 'medium', timeLimit: 60,
        correctOptionIndex: shuffled.indexOf(String(ans)),
        translations: {
            en: { title: `If A=1, B=2...Z=26, what is the value of "${word}"?`, description: 'Sum all letter values.', options: shuffled },
            hi: { title: `यदि A=1, B=2...Z=26 हो, तो "${word}" का मान क्या है?`, description: 'सभी अक्षरों के मान जोड़ें।', options: shuffled },
            kn: { title: `A=1, B=2...Z=26 ಆಗಿದ್ದರೆ, "${word}" ನ ಮೌಲ್ಯ ಏನು?`, description: 'ಎಲ್ಲಾ ಅಕ್ಷರ ಮೌಲ್ಯಗಳನ್ನು ಸೇರಿಸಿ.', options: shuffled },
        },
    };
}

// Machine-rate: N machines make N items in T minutes, so each machine makes 1 in T minutes
function machineQ(id: string, m1: number, t1: number, w1: number, m2: number, w2: number): IQQuestionRaw {
    const ans = t1; // Each machine produces 1 item in t1 min → m2 machines produce m2 items in t1 min
    const wr = [`${ans} min`, `${t1 * 2} min`, `${Math.round(t1 * m2 / m1)} min`, `${t1 + 5} min`];
    const shuffled = shuffle([0, 1, 2, 3]);
    return {
        id, domain: DOMAIN, category: CATEGORY, categoryIcon: ICON, difficulty: 'hard', timeLimit: 60,
        correctOptionIndex: shuffled.indexOf(0),
        translations: {
            en: { title: `${m1} machines make ${w1} items in ${t1} min. How long for ${m2} machines to make ${w2}?`, description: 'Think about rates.', options: shuffled.map(i => wr[i]) },
            hi: { title: `${m1} मशीनें ${t1} मिनट में ${w1} वस्तुएँ बनाती हैं। ${m2} मशीनें ${w2} बनाने में?`, description: 'दर सोचें।', options: shuffled.map(i => wr[i]) },
            kn: { title: `${m1} ಯಂತ್ರಗಳು ${t1} ನಿಮಿಷದಲ್ಲಿ ${w1} ವಸ್ತುಗಳನ್ನು ಮಾಡುತ್ತವೆ. ${m2} ಯಂತ್ರಗಳು ${w2} ಮಾಡಲು?`, description: 'ದರ ಯೋಚಿಸಿ.', options: shuffled.map(i => wr[i]) },
        },
    };
}

export function generateLogicalQuestions(): IQQuestionRaw[] {
    const qs: IQQuestionRaw[] = [];
    let n = 0;

    // Code-value questions (40 words)
    const words = ['CAT', 'DOG', 'SUN', 'MOON', 'STAR', 'TREE', 'RAIN', 'WIND', 'FIRE', 'LAKE', 'HILL', 'ROSE', 'GOLD', 'IRON', 'BIRD', 'FISH', 'LION', 'BEAR', 'DEER', 'WOLF', 'HAWK', 'DOVE', 'SWAN', 'CROW', 'LAMP', 'DOOR', 'BELL', 'DRUM', 'FLAG', 'SHIP', 'BOAT', 'ROAD', 'CITY', 'FARM', 'BOOK', 'RING', 'COIN', 'DICE', 'PEN', 'INK'];
    for (const w of words) qs.push(codeQ(`lr${String(++n).padStart(3, '0')}`, w));

    // More code words
    const words2 = ['CUP', 'JAR', 'BOX', 'BAG', 'HAT', 'MAP', 'NET', 'KEY', 'PIN', 'FAN', 'AXE', 'SAW', 'RUG', 'MAT', 'POT', 'PAN', 'JUG', 'TAP', 'OAK', 'ELM', 'FIG', 'YAM', 'OAT', 'RYE', 'PEA', 'NUT', 'GUM', 'WAX', 'TAR', 'DYE', 'ORE', 'GAS', 'OIL', 'ASH', 'MUD', 'ICE', 'FOG', 'DEW', 'DAM', 'BAY', 'DEN', 'HUT', 'INN', 'SPA', 'ZOO', 'GYM', 'LAB', 'PIT', 'TIP', 'JAB'];
    for (const w of words2) qs.push(codeQ(`lr${String(++n).padStart(3, '0')}`, w));

    // Syllogisms (hand-crafted, correct answer at index 0)
    const syllogisms: [string, string[], string, string[], string, string[]][] = [
        ['All dogs are animals. All animals breathe. Therefore:', ['Dogs breathe', 'Dogs are cats', 'Animals are dogs', 'None of these'], 'सभी कुत्ते जानवर हैं। सभी जानवर सांस लेते हैं। इसलिए:', ['कुत्ते सांस लेते हैं', 'कुत्ते बिल्लियाँ हैं', 'जानवर कुत्ते हैं', 'इनमें से कोई नहीं'], 'ಎಲ್ಲಾ ನಾಯಿಗಳು ಪ್ರಾಣಿಗಳು. ಎಲ್ಲಾ ಪ್ರಾಣಿಗಳು ಉಸಿರಾಡುತ್ತವೆ. ಆದ್ದರಿಂದ:', ['ನಾಯಿಗಳು ಉಸಿರಾಡುತ್ತವೆ', 'ನಾಯಿಗಳು ಬೆಕ್ಕುಗಳು', 'ಪ್ರಾಣಿಗಳು ನಾಯಿಗಳು', 'ಇವುಗಳಲ್ಲಿ ಯಾವುದೂ ಅಲ್ಲ']],
        ['All teachers are educated. Ram is a teacher. Therefore:', ['Ram is educated', 'Ram is not educated', 'All educated are teachers', 'None of these'], 'सभी शिक्षक शिक्षित हैं। राम शिक्षक है। इसलिए:', ['राम शिक्षित है', 'राम शिक्षित नहीं', 'सभी शिक्षित शिक्षक हैं', 'इनमें से कोई नहीं'], 'ಎಲ್ಲಾ ಶಿಕ್ಷಕರು ವಿದ್ಯಾವಂತರು. ರಾಮ್ ಶಿಕ್ಷಕ. ಆದ್ದರಿಂದ:', ['ರಾಮ್ ವಿದ್ಯಾವಂತ', 'ರಾಮ್ ವಿದ್ಯಾವಂತನಲ್ಲ', 'ಎಲ್ಲಾ ವಿದ್ಯಾವಂತರು ಶಿಕ್ಷಕರು', 'ಇವುಗಳಲ್ಲಿ ಯಾವುದೂ ಅಲ್ಲ']],
        ['Some fruits are sweet. All sweets are liked. Therefore:', ['Some fruits are liked', 'All fruits are liked', 'No fruits are liked', 'All liked are fruits'], 'कुछ फल मीठे हैं। सभी मीठे पसंद हैं। इसलिए:', ['कुछ फल पसंद हैं', 'सभी फल पसंद हैं', 'कोई फल पसंद नहीं', 'सभी पसंद फल हैं'], 'ಕೆಲವು ಹಣ್ಣುಗಳು ಸಿಹಿ. ಎಲ್ಲಾ ಸಿಹಿ ಇಷ್ಟ. ಆದ್ದರಿಂದ:', ['ಕೆಲವು ಹಣ್ಣುಗಳು ಇಷ್ಟ', 'ಎಲ್ಲಾ ಹಣ್ಣುಗಳು ಇಷ್ಟ', 'ಯಾವ ಹಣ್ಣೂ ಇಷ್ಟವಿಲ್ಲ', 'ಎಲ್ಲಾ ಇಷ್ಟ ಹಣ್ಣುಗಳು']],
        ['All mammals breathe air. Whales are mammals. Therefore:', ['Whales breathe air', 'Whales live on land', 'All air breathers are whales', 'None of these'], 'सभी स्तनधारी हवा में सांस लेते हैं। व्हेल स्तनधारी है। इसलिए:', ['व्हेल हवा में सांस लेती है', 'व्हेल जमीन पर रहती है', 'सभी सांस लेने वाले व्हेल हैं', 'इनमें से कोई नहीं'], 'ಎಲ್ಲಾ ಸಸ್ತನಿಗಳು ಗಾಳಿ ಉಸಿರಾಡುತ್ತವೆ. ತಿಮಿಂಗಿಲ ಸಸ್ತನಿ. ಆದ್ದರಿಂದ:', ['ತಿಮಿಂಗಿಲ ಗಾಳಿ ಉಸಿರಾಡುತ್ತದೆ', 'ತಿಮಿಂಗಿಲ ಭೂಮಿಯಲ್ಲಿ ವಾಸಿಸುತ್ತದೆ', 'ಎಲ್ಲಾ ಗಾಳಿ ಉಸಿರಾಡುವವು ತಿಮಿಂಗಿಲ', 'ಇವುಗಳಲ್ಲಿ ಯಾವುದೂ ಅಲ್ಲ']],
    ];
    for (const [enT, enO, hiT, hiO, knT, knO] of syllogisms) {
        qs.push(makeQ(`lr${String(++n).padStart(3, '0')}`, 'medium', 0, [enT, 'Apply the syllogism.', enO], [hiT, 'न्याय वाक्य लागू करें।', hiO], [knT, 'ನ್ಯಾಯವಾಕ್ಯ ಅನ್ವಯಿಸಿ.', knO]));
    }

    // Analogies (correct at index 0)
    const analogies: [string, string[], string, string[], string, string[]][] = [
        ['Pen:Writer :: Brush:?', ['Painter', 'Teacher', 'Doctor', 'Farmer'], 'कलम:लेखक :: ब्रश:?', ['चित्रकार', 'शिक्षक', 'डॉक्टर', 'किसान'], 'ಪೆನ್:ಬರಹಗಾರ :: ಬ್ರಷ್:?', ['ಚಿತ್ರಕಾರ', 'ಶಿಕ್ಷಕ', 'ವೈದ್ಯ', 'ರೈತ']],
        ['Eye:See :: Ear:?', ['Hear', 'Sound', 'Nose', 'Music'], 'आंख:देखना :: कान:?', ['सुनना', 'आवाज़', 'नाक', 'संगीत'], 'ಕಣ್ಣು:ನೋಡು :: ಕಿವಿ:?', ['ಕೇಳು', 'ಶಬ್ದ', 'ಮೂಗು', 'ಸಂಗೀತ']],
        ['Book:Library :: Car:?', ['Garage', 'Road', 'Engine', 'Wheel'], 'किताब:पुस्तकालय :: कार:?', ['गैरेज', 'सड़क', 'इंजन', 'पहिया'], 'ಪುಸ್ತಕ:ಗ್ರಂಥಾಲಯ :: ಕಾರು:?', ['ಗ್ಯಾರೇಜ್', 'ರಸ್ತೆ', 'ಎಂಜಿನ್', 'ಚಕ್ರ']],
        ['Doctor:Hospital :: Chef:?', ['Kitchen', 'Medicine', 'School', 'Garden'], 'डॉक्टर:अस्पताल :: शेफ:?', ['रसोई', 'दवा', 'स्कूल', 'बगीचा'], 'ವೈದ್ಯ:ಆಸ್ಪತ್ರೆ :: ಅಡುಗೆಯ:?', ['ಅಡುಗೆಮನೆ', 'ಔಷಧ', 'ಶಾಲೆ', 'ತೋಟ']],
        ['Fish:Water :: Bird:?', ['Sky', 'Tree', 'Nest', 'Cage'], 'मछली:पानी :: पक्षी:?', ['आकाश', 'पेड़', 'घोंसला', 'पिंजरा'], 'ಮೀನು:ನೀರು :: ಪಕ್ಷಿ:?', ['ಆಕಾಶ', 'ಮರ', 'ಗೂಡು', 'ಪಂಜರ']],
        ['Shoe:Foot :: Glove:?', ['Hand', 'Head', 'Arm', 'Leg'], 'जूता:पैर :: दस्ताना:?', ['हाथ', 'सिर', 'बांह', 'टांग'], 'ಶೂ:ಪಾದ :: ಗ್ಲೌಸ್:?', ['ಕೈ', 'ತಲೆ', 'ತೋಳು', 'ಕಾಲು']],
        ['Hammer:Nail :: Screwdriver:?', ['Screw', 'Wood', 'Metal', 'Bolt'], 'हथौड़ा:कील :: पेचकस:?', ['पेच', 'लकड़ी', 'धातु', 'बोल्ट'], 'ಸುತ್ತಿಗೆ:ಮೊಳೆ :: ಸ್ಕ್ರೂಡ್ರೈವರ್:?', ['ಸ್ಕ್ರೂ', 'ಮರ', 'ಲೋಹ', 'ಬೋಲ್ಟ್']],
        ['Puppy:Dog :: Kitten:?', ['Cat', 'Rat', 'Rabbit', 'Goat'], 'पिल्ला:कुत्ता :: बिल्ली का बच्चा:?', ['बिल्ली', 'चूहा', 'खरगोश', 'बकरी'], 'ನಾಯಿಮರಿ:ನಾಯಿ :: ಬೆಕ್ಕಿನಮರಿ:?', ['ಬೆಕ್ಕು', 'ಇಲಿ', 'ಮೊಲ', 'ಆಡು']],
        ['Cloth:Tailor :: Wood:?', ['Carpenter', 'Blacksmith', 'Mason', 'Potter'], 'कपड़ा:दर्जी :: लकड़ी:?', ['बढ़ई', 'लोहार', 'राजमिस्त्री', 'कुम्हार'], 'ಬಟ್ಟೆ:ದರ್ಜಿ :: ಮರ:?', ['ಬಡಗಿ', 'ಕಮ್ಮಾರ', 'ಕಲ್ಲುಕುಟಿಗ', 'ಕುಂಬಾರ']],
        ['Cow:Calf :: Horse:?', ['Foal', 'Pup', 'Cub', 'Lamb'], 'गाय:बछड़ा :: घोड़ा:?', ['बछेड़ा', 'पिल्ला', 'शावक', 'मेमना'], 'ಹಸು:ಕರು :: ಕುದುರೆ:?', ['ಮರಿಕುದುರೆ', 'ನಾಯಿಮರಿ', 'ಮರಿ', 'ಕುರಿಮರಿ']],
        ['Milk:Curd :: Grape:?', ['Wine', 'Juice', 'Jam', 'Raisin'], 'दूध:दही :: अंगूर:?', ['शराब', 'रस', 'जैम', 'किशमिश'], 'ಹಾಲು:ಮೊಸರು :: ದ್ರಾಕ್ಷಿ:?', ['ವೈನ್', 'ರಸ', 'ಜಾಮ್', 'ಒಣದ್ರಾಕ್ಷಿ']],
        ['Bee:Hive :: Human:?', ['House', 'Forest', 'Cave', 'Office'], 'मधुमक्खी:छत्ता :: मनुष्य:?', ['घर', 'जंगल', 'गुफा', 'कार्यालय'], 'ಜೇನುನೊಣ:ಜೇನುಗೂಡು :: ಮನುಷ್ಯ:?', ['ಮನೆ', 'ಕಾಡು', 'ಗುಹೆ', 'ಕಚೇರಿ']],
        ['Keyboard:Type :: Brush:?', ['Paint', 'Clean', 'Write', 'Draw'], 'कीबोर्ड:टाइप :: ब्रश:?', ['पेंट', 'साफ', 'लिखो', 'बनाओ'], 'ಕೀಬೋರ್ಡ್:ಟೈಪ್ :: ಬ್ರಷ್:?', ['ಪೇಂಟ್', 'ಸ್ವಚ್ಛ', 'ಬರೆ', 'ಚಿತ್ರಿಸು']],
    ];
    for (const [enT, enO, hiT, hiO, knT, knO] of analogies) {
        qs.push(makeQ(`lr${String(++n).padStart(3, '0')}`, 'easy', 0, [enT, 'Find the relationship.', enO], [hiT, 'संबंध खोजें।', hiO], [knT, 'ಸಂಬಂಧ ಕಂಡುಹಿಡಿಯಿರಿ.', knO]));
    }

    // Ranking questions
    const rankings: [string, string[], string, string[], string, string[]][] = [
        ['A>B>C>D. Who is smallest?', ['D', 'A', 'B', 'C'], 'A>B>C>D. सबसे छोटा कौन?', ['D', 'A', 'B', 'C'], 'A>B>C>D. ಯಾರು ಚಿಕ್ಕವರು?', ['D', 'A', 'B', 'C']],
        ['P is taller than Q. R is shorter than Q. Who is tallest?', ['P', 'Q', 'R', 'Cannot say'], 'P, Q से लंबा। R, Q से छोटा। सबसे लंबा?', ['P', 'Q', 'R', 'नहीं कह सकते'], 'P, Q ಗಿಂತ ಎತ್ತರ. R, Q ಗಿಂತ ಕುಳ್ಳ. ಎತ್ತರ?', ['P', 'Q', 'R', 'ಹೇಳಲಾಗದು']],
        ['M>N, N>O, O>P. Is M>P true?', ['True', 'False', 'Cannot say', 'Sometimes'], 'M>N, N>O, O>P. M>P सत्य है?', ['सत्य', 'असत्य', 'नहीं कह सकते', 'कभी-कभी'], 'M>N, N>O, O>P. M>P ಸತ್ಯವೇ?', ['ಸತ್ಯ', 'ಸುಳ್ಳು', 'ಹೇಳಲಾಗದು', 'ಕೆಲವೊಮ್ಮೆ']],
        ['Ram is 5th from front, 6th from back. Total people?', ['10', '11', '9', '12'], 'राम आगे से 5वां, पीछे से 6वां। कुल लोग?', ['10', '11', '9', '12'], 'ರಾಮ್ ಮುಂದಿನಿಂದ 5ನೇ, ಹಿಂದಿನಿಂದ 6ನೇ. ಒಟ್ಟು?', ['10', '11', '9', '12']],
    ];
    for (const [enT, enO, hiT, hiO, knT, knO] of rankings) {
        qs.push(makeQ(`lr${String(++n).padStart(3, '0')}`, 'easy', 0, [enT, 'Analyze carefully.', enO], [hiT, 'ध्यान से विश्लेषण करें।', hiO], [knT, 'ಎಚ್ಚರಿಕೆಯಿಂದ ವಿಶ್ಲೇಷಿಸಿ.', knO]));
    }

    // Machine-rate questions
    for (const [m1, t1, w1, m2, w2] of [[5, 5, 5, 100, 100], [3, 3, 3, 9, 9], [7, 7, 7, 49, 49], [4, 4, 4, 16, 16], [6, 6, 6, 36, 36], [8, 8, 8, 64, 64], [10, 10, 10, 100, 100], [2, 2, 2, 8, 8]] as [number, number, number, number, number][]) {
        qs.push(machineQ(`lr${String(++n).padStart(3, '0')}`, m1, t1, w1, m2, w2));
    }

    return qs;
}
