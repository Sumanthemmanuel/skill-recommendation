import type { IQQuestionRaw } from '../iqTypes';

const DOMAIN = 'spatial_reasoning' as const;
const CATEGORY = 'Spatial Reasoning' as const;
const ICON = 'view_in_ar' as const;
type Difficulty = 'easy' | 'medium' | 'hard';

function shuffle<T>(a: T[]): T[] {
    const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[b[i], b[j]] = [b[j], b[i]]; } return b;
}
function gw(c: number, n: number): number[] {
    const s = new Set<number>();[c + 1, c - 1, c + 2, c - 2, c + 3, c + 4].forEach(v => { if (v >= 0 && v !== c) s.add(v); }); return [...s].slice(0, n);
}

// Correct answer at index 0, shuffled before returning
function makeQ(id: string, d: Difficulty, en: [string, string, string[]], hi: [string, string, string[]], kn: [string, string, string[]]): IQQuestionRaw {
    const indices = [0, 1, 2, 3];
    const shuffled = shuffle(indices);
    return {
        id, domain: DOMAIN, category: CATEGORY, categoryIcon: ICON, difficulty: d, timeLimit: 60,
        correctOptionIndex: shuffled.indexOf(0),
        translations: {
            en: { title: en[0], description: en[1], options: shuffled.map(i => en[2][i]) },
            hi: { title: hi[0], description: hi[1], options: shuffled.map(i => hi[2][i]) },
            kn: { title: kn[0], description: kn[1], options: shuffled.map(i => kn[2][i]) },
        },
    };
}

function makeNumericQ(id: string, d: Difficulty, ans: string, wrongs: string[], en: [string, string], hi: [string, string], kn: [string, string]): IQQuestionRaw {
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

// 3D shapes data: [en_name, faces, edges, vertices, hi_name, kn_name]
const shapes: [string, number, number, number, string, string][] = [
    ['Cube', 6, 12, 8, 'घन', 'ಘನ'], ['Cuboid', 6, 12, 8, 'घनाभ', 'ಘನಾಕೃತಿ'],
    ['Tetrahedron', 4, 6, 4, 'चतुष्फलक', 'ಚತುರ್ಮುಖಿ'], ['Octahedron', 8, 12, 6, 'अष्टफलक', 'ಅಷ್ಟಮುಖಿ'],
    ['Triangular Prism', 5, 9, 6, 'त्रिभुजाकार प्रिज्म', 'ತ್ರಿಕೋನ ಪ್ರಿಸಂ'],
    ['Pentagonal Prism', 7, 15, 10, 'पंचभुजीय प्रिज्म', 'ಪಂಚಭುಜ ಪ್ರಿಸಂ'],
    ['Hexagonal Prism', 8, 18, 12, 'षट्भुजीय प्रिज्म', 'ಷಡ್ಭುಜ ಪ್ರಿಸಂ'],
    ['Square Pyramid', 5, 8, 5, 'वर्ग पिरामिड', 'ಚೌಕ ಪಿರಮಿಡ್'],
    ['Pentagonal Pyramid', 6, 10, 6, 'पंचभुजीय पिरामिड', 'ಪಂಚಭುಜ ಪಿರಮಿಡ್'],
    ['Cylinder', 3, 2, 0, 'बेलन', 'ಸಿಲಿಂಡರ್'], ['Cone', 2, 1, 1, 'शंकु', 'ಶಂಕು'],
    ['Sphere', 1, 0, 0, 'गोला', 'ಗೋಳ'], ['Hemisphere', 2, 1, 0, 'अर्धगोला', 'ಅರ್ಧಗೋಳ'],
    ['Icosahedron', 20, 30, 12, 'इकोसाहेड्रोन', 'ಐಕೋಸಾಹೆಡ್ರಾನ್'],
];

export function generateSpatialQuestions(): IQQuestionRaw[] {
    const qs: IQQuestionRaw[] = []; let n = 0;
    const id = () => `sr${String(++n).padStart(3, '0')}`;

    // Faces questions
    for (const [name, faces, , , hi, kn] of shapes) {
        const wr = gw(faces, 3);
        qs.push(makeNumericQ(id(), 'easy', String(faces), wr.map(String),
            [`How many faces does a ${name} have?`, 'Count the flat surfaces.'],
            [`${hi} के कितने फलक हैं?`, 'सपाट सतहों को गिनें।'],
            [`${kn} ಎಷ್ಟು ಮುಖಗಳನ್ನು ಹೊಂದಿದೆ?`, 'ಸಮತಟ್ಟಾದ ಮೇಲ್ಮೈಗಳನ್ನು ಎಣಿಸಿ.']));
    }
    // Edges questions
    for (const [name, , edges, , hi, kn] of shapes) {
        if (edges === 0) continue;
        const wr = gw(edges, 3);
        qs.push(makeNumericQ(id(), 'medium', String(edges), wr.map(String),
            [`How many edges does a ${name} have?`, 'Count all edges.'],
            [`${hi} के कितने किनारे हैं?`, 'सभी किनारे गिनें।'],
            [`${kn} ಎಷ್ಟು ಅಂಚುಗಳನ್ನು ಹೊಂದಿದೆ?`, 'ಎಲ್ಲಾ ಅಂಚುಗಳನ್ನು ಎಣಿಸಿ.']));
    }
    // Vertices questions
    for (const [name, , , vertices, hi, kn] of shapes) {
        const wr = gw(vertices, 3);
        qs.push(makeNumericQ(id(), 'medium', String(vertices), wr.map(String),
            [`How many vertices does a ${name} have?`, 'Count corner points.'],
            [`${hi} के कितने शीर्ष हैं?`, 'कोने के बिंदु गिनें।'],
            [`${kn} ಎಷ್ಟು ಶೃಂಗಗಳನ್ನು ಹೊಂದಿದೆ?`, 'ಮೂಲೆ ಬಿಂದುಗಳನ್ನು ಎಣಿಸಿ.']));
    }

    // Fold questions (correct at index 0)
    const folds: [string, string[], string, string[], string, string[]][] = [
        ['Fold a square diagonally. Shape?', ['Triangle', 'Rectangle', 'Pentagon', 'Trapezoid'], 'वर्ग को विकर्ण पर मोड़ें। आकार?', ['त्रिभुज', 'आयत', 'पंचभुज', 'समलंब'], 'ಚೌಕವನ್ನು ಕರ್ಣವಾಗಿ ಮಡಿಸಿ. ಆಕಾರ?', ['ತ್ರಿಕೋನ', 'ಆಯತ', 'ಪಂಚಭುಜ', 'ಟ್ರಪೆಜಾಯಿಡ್']],
        ['Fold a circle in half. Shape?', ['Semicircle', 'Quarter circle', 'Triangle', 'Oval'], 'वृत्त को आधा मोड़ें। आकार?', ['अर्धवृत्त', 'चतुर्थांश', 'त्रिभुज', 'अंडाकार'], 'ವೃತ್ತವನ್ನು ಅರ್ಧಕ್ಕೆ ಮಡಿಸಿ. ಆಕಾರ?', ['ಅರ್ಧವೃತ್ತ', 'ಕಾಲು ವೃತ್ತ', 'ತ್ರಿಕೋನ', 'ಅಂಡಾಕಾರ']],
        ['Fold a rectangle lengthwise in half. Shape?', ['Rectangle', 'Square', 'Triangle', 'Trapezoid'], 'आयत को लंबाई में आधा मोड़ें। आकार?', ['आयत', 'वर्ग', 'त्रिभुज', 'समलंब'], 'ಆಯತವನ್ನು ಉದ್ದಕ್ಕೆ ಅರ್ಧಕ್ಕೆ ಮಡಿಸಿ. ಆಕಾರ?', ['ಆಯತ', 'ಚೌಕ', 'ತ್ರಿಕೋನ', 'ಟ್ರಪೆಜಾಯಿಡ್']],
    ];
    for (const [enT, enO, hiT, hiO, knT, knO] of folds)
        qs.push(makeQ(id(), 'easy', [enT, 'Visualize folding.', enO], [hiT, 'मोड़ने की कल्पना करें।', hiO], [knT, 'ಮಡಿಸುವುದನ್ನು ಊಹಿಸಿ.', knO]));

    // Cross-section questions
    const crossSections: [string, string[], string, string[], string, string[]][] = [
        ['Cut a cylinder straight across. Cross-section?', ['Circle', 'Oval', 'Rectangle', 'Square'], 'बेलन को सीधा काटें। अनुप्रस्थ काट?', ['वृत्त', 'अंडाकार', 'आयत', 'वर्ग'], 'ಸಿಲಿಂಡರ್ ನೇರವಾಗಿ ಕತ್ತರಿಸಿ. ಅಡ್ಡ-ಛೇದ?', ['ವೃತ್ತ', 'ಅಂಡಾಕಾರ', 'ಆಯತ', 'ಚೌಕ']],
        ['Cut a cone parallel to base. Cross-section?', ['Circle', 'Triangle', 'Ellipse', 'Rectangle'], 'शंकु को आधार के समानांतर काटें। अनुप्रस्थ काट?', ['वृत्त', 'त्रिभुज', 'दीर्घवृत्त', 'आयत'], 'ಶಂಕುವನ್ನು ಆಧಾರಕ್ಕೆ ಸಮಾನಾಂತರವಾಗಿ ಕತ್ತರಿಸಿ. ಅಡ್ಡ-ಛೇದ?', ['ವೃತ್ತ', 'ತ್ರಿಕೋನ', 'ದೀರ್ಘವೃತ್ತ', 'ಆಯತ']],
        ['Cut a sphere. Cross-section?', ['Circle', 'Oval', 'Semicircle', 'Ellipse'], 'गोले को काटें। अनुप्रस्थ काट?', ['वृत्त', 'अंडाकार', 'अर्धवृत्त', 'दीर्घवृत्त'], 'ಗೋಳವನ್ನು ಕತ್ತರಿಸಿ. ಅಡ್ಡ-ಛೇದ?', ['ವೃತ್ತ', 'ಅಂಡಾಕಾರ', 'ಅರ್ಧವೃತ್ತ', 'ದೀರ್ಘವೃತ್ತ']],
    ];
    for (const [enT, enO, hiT, hiO, knT, knO] of crossSections)
        qs.push(makeQ(id(), 'medium', [enT, 'Imagine slicing.', enO], [hiT, 'काटने की कल्पना करें।', hiO], [knT, 'ಕತ್ತರಿಸುವುದನ್ನು ಊಹಿಸಿ.', knO]));

    // Rotation/mirror questions
    const rotations: [string, string[], string, string[], string, string[]][] = [
        ['Rotate "N" 180°. Result?', ['N', 'Z', 'И', 'U'], '"N" को 180° घुमाएँ। परिणाम?', ['N', 'Z', 'И', 'U'], '"N" ಅನ್ನು 180° ತಿರುಗಿಸಿ. ಫಲಿತಾಂಶ?', ['N', 'Z', 'И', 'U']],
        ['Mirror image of "b"?', ['d', 'p', 'q', 'b'], '"b" का दर्पण प्रतिबिंब?', ['d', 'p', 'q', 'b'], '"b" ನ ಕನ್ನಡಿ ಪ್ರತಿಬಿಂಬ?', ['d', 'p', 'q', 'b']],
        ['Mirror image of "p"?', ['q', 'b', 'd', 'p'], '"p" का दर्पण प्रतिबिंब?', ['q', 'b', 'd', 'p'], '"p" ನ ಕನ್ನಡಿ ಪ್ರತಿಬಿಂಬ?', ['q', 'b', 'd', 'p']],
        ['Mirror image of "d"?', ['b', 'p', 'q', 'd'], '"d" का दर्पण प्रतिबिंब?', ['b', 'p', 'q', 'd'], '"d" ನ ಕನ್ನಡಿ ಪ್ರತಿಬಿಂಬ?', ['b', 'p', 'q', 'd']],
        ['Rotate "H" 180°. Result?', ['H', 'I', 'M', 'W'], '"H" को 180° घुमाएँ। परिणाम?', ['H', 'I', 'M', 'W'], '"H" ಅನ್ನು 180° ತಿರುಗಿಸಿ. ಫಲಿತಾಂಶ?', ['H', 'I', 'M', 'W']],
    ];
    for (const [enT, enO, hiT, hiO, knT, knO] of rotations)
        qs.push(makeQ(id(), 'medium', [enT, 'Visualize the transformation.', enO], [hiT, 'रूपांतरण की कल्पना करें।', hiO], [knT, 'ರೂಪಾಂತರ ಊಹಿಸಿ.', knO]));

    // Clock angle questions
    for (const [h, m] of [[3, 0], [6, 0], [9, 0], [12, 0], [3, 15], [3, 30], [6, 15], [9, 30], [12, 30], [1, 0], [2, 0], [4, 0], [5, 0], [7, 0], [8, 0], [10, 0], [11, 0], [1, 30], [2, 30], [4, 30], [5, 30], [7, 30], [8, 30], [10, 30], [11, 30], [3, 45], [6, 45], [9, 45]] as [number, number][]) {
        const hAngle = (h % 12) * 30 + m * 0.5;
        const mAngle = m * 6;
        const diff = Math.abs(hAngle - mAngle);
        const ans = Math.min(diff, 360 - diff);
        const ansStr = `${ans}°`;
        const wr = [`${ans + 30}°`, `${ans > 45 ? ans - 30 : ans + 60}°`, `${Math.abs(ans - 90)}°`];
        qs.push(makeNumericQ(id(), 'hard', ansStr, wr,
            [`Clock shows ${h}:${m < 10 ? '0' + m : m}. Angle between hands?`, 'Calculate the angle.'],
            [`घड़ी ${h}:${m < 10 ? '0' + m : m} दिखाती है। सुइयों के बीच कोण?`, 'कोण की गणना करें।'],
            [`ಗಡಿಯಾರ ${h}:${m < 10 ? '0' + m : m} ತೋರಿಸುತ್ತದೆ. ಮುಳ್ಳುಗಳ ನಡುವಿನ ಕೋನ?`, 'ಕೋನ ಲೆಕ್ಕ ಹಾಕಿ.']));
    }

    // Triangle counting
    for (let l = 1; l <= 8; l++) {
        let total = 0; for (let i = 1; i <= l + 1; i++) total += i;
        const wr = gw(total, 3);
        qs.push(makeNumericQ(id(), 'hard', String(total), wr.map(String),
            [`Triangle divided by ${l} horizontal line${l > 1 ? 's' : ''}. Total triangles?`, 'Count all including overlapping.'],
            [`${l} क्षैतिज रेखा${l > 1 ? 'ओं' : ''} से विभाजित त्रिभुज। कुल त्रिभुज?`, 'ओवरलैप सहित सभी गिनें।'],
            [`${l} ಅಡ್ಡ ಗೆರೆ${l > 1 ? 'ಗಳಿಂದ' : 'ಯಿಂದ'} ವಿಭಜಿತ ತ್ರಿಕೋನ. ಒಟ್ಟು ತ್ರಿಕೋನಗಳು?`, 'ಅತಿಕ್ರಮಿಸುವವುಗಳನ್ನು ಒಳಗೊಂಡಂತೆ ಎಣಿಸಿ.']));
    }

    // Area & perimeter questions
    for (const [l, w] of [[3, 4], [5, 6], [7, 8], [10, 12], [4, 9], [6, 11], [8, 3], [15, 4], [7, 7], [9, 5], [12, 3], [6, 8], [11, 7], [13, 2], [5, 14], [20, 5], [8, 9], [3, 16], [10, 10], [4, 15]] as [number, number][]) {
        const area = l * w; const perim = 2 * (l + w);
        qs.push(makeNumericQ(id(), 'easy', `${area}`, gw(area, 3).map(String),
            [`Area of rectangle ${l}×${w}?`, 'Area = length × width'],
            [`आयत ${l}×${w} का क्षेत्रफल?`, 'क्षेत्रफल = लंबाई × चौड़ाई'],
            [`ಆಯತ ${l}×${w} ರ ವಿಸ್ತೀರ್ಣ?`, 'ವಿಸ್ತೀರ್ಣ = ಉದ್ದ × ಅಗಲ']));
        qs.push(makeNumericQ(id(), 'easy', `${perim}`, gw(perim, 3).map(String),
            [`Perimeter of rectangle ${l}×${w}?`, 'P = 2(l+w)'],
            [`आयत ${l}×${w} का परिमाप?`, 'P = 2(l+w)'],
            [`ಆಯತ ${l}×${w} ರ ಸುತ್ತಳತೆ?`, 'P = 2(l+w)']));
    }

    return qs;
}
