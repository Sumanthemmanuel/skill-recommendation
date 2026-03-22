import type { IQQuestionRaw } from '../iqTypes';

const DOMAIN = 'verbal_intelligence' as const;
const CATEGORY = 'Verbal Intelligence' as const;
const ICON = 'menu_book' as const;
type Difficulty = 'easy' | 'medium' | 'hard';

function shuffle<T>(a: T[]): T[] {
    const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[b[i], b[j]] = [b[j], b[i]]; } return b;
}

// Correct answer always at index 0, shuffled before returning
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

// Antonym pairs: [word, antonym, wrong1, wrong2, wrong3, hi_word, hi_ans, hi_w1, hi_w2, hi_w3, kn_word, kn_ans, kn_w1, kn_w2, kn_w3]
const antonyms: [string, string, string, string, string, string, string, string, string, string, string, string, string, string, string][] = [
    ['Benevolent', 'Malevolent', 'Kind', 'Generous', 'Charitable', 'उदार', 'दुष्ट', 'दयालु', 'उदारता', 'दानशील', 'ಉದಾರ', 'ದುಷ್ಟ', 'ದಯಾಳು', 'ಔದಾರ್ಯ', 'ದಾನಶೀಲ'],
    ['Audacious', 'Timid', 'Brave', 'Fearless', 'Reckless', 'साहसी', 'डरपोक', 'बहादुर', 'निडर', 'लापरवाह', 'ಸಾಹಸಿ', 'ಹೇಡಿ', 'ಧೈರ್ಯಶಾಲಿ', 'ನಿರ್ಭೀತ', 'ಅಜಾಗರೂಕ'],
    ['Lucid', 'Obscure', 'Clear', 'Transparent', 'Simple', 'स्पष्ट', 'अस्पष्ट', 'साफ', 'पारदर्शी', 'सरल', 'ಸ್ಪಷ್ಟ', 'ಅಸ್ಪಷ್ಟ', 'ಶುಭ್ರ', 'ಪಾರದರ್ಶಕ', 'ಸರಳ'],
    ['Ancient', 'Modern', 'Old', 'Historic', 'Antique', 'प्राचीन', 'आधुनिक', 'पुराना', 'ऐतिहासिक', 'प्राचीन वस्तु', 'ಪ್ರಾಚೀನ', 'ಆಧುನಿಕ', 'ಹಳೆಯ', 'ಐತಿಹಾಸಿಕ', 'ಪುರಾತನ'],
    ['Abundant', 'Scarce', 'Plentiful', 'Ample', 'Rich', 'प्रचुर', 'दुर्लभ', 'बहुत', 'पर्याप्त', 'अमीर', 'ಸಮೃದ್ಧ', 'ವಿರಳ', 'ಹೇರಳ', 'ಸಾಕಷ್ಟು', 'ಶ್ರೀಮಂತ'],
    ['Brave', 'Cowardly', 'Heroic', 'Valiant', 'Bold', 'बहादुर', 'कायर', 'वीर', 'शूर', 'साहसी', 'ಧೈರ್ಯಶಾಲಿ', 'ಹೇಡಿ', 'ವೀರ', 'ಶೂರ', 'ಸಾಹಸಿ'],
    ['Genuine', 'Fake', 'Real', 'Authentic', 'True', 'असली', 'नकली', 'वास्तविक', 'प्रामाणिक', 'सच्चा', 'ನಿಜವಾದ', 'ನಕಲಿ', 'ವಾಸ್ತವಿಕ', 'ಪ್ರಾಮಾಣಿಕ', 'ಸತ್ಯ'],
    ['Expand', 'Contract', 'Grow', 'Enlarge', 'Widen', 'विस्तार', 'संकुचन', 'बढ़ना', 'बड़ा करना', 'चौड़ा', 'ವಿಸ್ತರಿಸು', 'ಸಂಕುಚಿಸು', 'ಬೆಳೆ', 'ಹಿಗ್ಗಿಸು', 'ಅಗಲಿಸು'],
    ['Triumph', 'Defeat', 'Victory', 'Success', 'Win', 'विजय', 'हार', 'जीत', 'सफलता', 'जीतना', 'ವಿಜಯ', 'ಸೋಲು', 'ಗೆಲುವು', 'ಯಶಸ್ಸು', 'ಗೆಲ್ಲು'],
    ['Create', 'Destroy', 'Make', 'Build', 'Form', 'बनाना', 'नष्ट', 'रचना', 'निर्माण', 'रूप', 'ಸೃಷ್ಟಿಸು', 'ನಾಶಮಾಡು', 'ಮಾಡು', 'ಕಟ್ಟು', 'ರೂಪಿಸು'],
    ['Calm', 'Agitated', 'Peaceful', 'Serene', 'Quiet', 'शांत', 'उत्तेजित', 'शांतिपूर्ण', 'सौम्य', 'चुप', 'ಶಾಂತ', 'ಉದ್ರೇಕಿತ', 'ಶಾಂತಿಯುತ', 'ಸೌಮ್ಯ', 'ಮೌನ'],
    ['Polite', 'Rude', 'Courteous', 'Gentle', 'Mannered', 'विनम्र', 'अशिष्ट', 'शिष्ट', 'सौम्य', 'शिष्टाचारी', 'ವಿನಯಶೀಲ', 'ಅಸಭ್ಯ', 'ಶಿಷ್ಟ', 'ಸೌಮ್ಯ', 'ಸಭ್ಯ'],
    ['Simple', 'Complex', 'Easy', 'Plain', 'Basic', 'सरल', 'जटिल', 'आसान', 'सादा', 'मूल', 'ಸರಳ', 'ಸಂಕೀರ್ಣ', 'ಸುಲಭ', 'ಸಾದಾ', 'ಮೂಲ'],
    ['Generous', 'Stingy', 'Kind', 'Giving', 'Liberal', 'उदार', 'कंजूस', 'दयालु', 'देने वाला', 'उदारवादी', 'ಉದಾರ', 'ಜಿಪುಣ', 'ದಯಾಳು', 'ಕೊಡುವ', 'ಉದಾರವಾದಿ'],
    ['Accept', 'Reject', 'Take', 'Receive', 'Agree', 'स्वीकार', 'अस्वीकार', 'लेना', 'प्राप्त', 'सहमत', 'ಸ್ವೀಕರಿಸು', 'ತಿರಸ್ಕರಿಸು', 'ತೆಗೆದುಕೊ', 'ಪಡೆ', 'ಒಪ್ಪು'],
];

// Synonym pairs: [word, synonym, wrong1, wrong2, wrong3, hi...]
const synonyms: [string, string, string, string, string, string, string, string, string, string, string, string, string, string, string][] = [
    ['Ephemeral', 'Transient', 'Permanent', 'Eternal', 'Robust', 'क्षणिक', 'अस्थायी', 'स्थायी', 'शाश्वत', 'मजबूत', 'ಕ್ಷಣಿಕ', 'ತಾತ್ಕಾಲಿಕ', 'ಶಾಶ್ವತ', 'ನಿತ್ಯ', 'ದೃಢ'],
    ['Diligent', 'Hardworking', 'Lazy', 'Careless', 'Idle', 'मेहनती', 'परिश्रमी', 'आलसी', 'लापरवाह', 'निठल्ला', 'ಶ್ರಮಶೀಲ', 'ಕಷ್ಟಪಟ್ಟು ಕೆಲಸ ಮಾಡುವ', 'ಸೋಮಾರಿ', 'ಅಜಾಗರೂಕ', 'ನಿಷ್ಕ್ರಿಯ'],
    ['Candid', 'Honest', 'Deceitful', 'Tricky', 'Sly', 'स्पष्टवादी', 'ईमानदार', 'धोखेबाज', 'चालाक', 'धूर्त', 'ಮುಕ್ತ', 'ಪ್ರಾಮಾಣಿಕ', 'ಮೋಸಗಾರ', 'ತಂತ್ರಗಾರ', 'ಕುತಂತ್ರಿ'],
    ['Eloquent', 'Articulate', 'Silent', 'Mumbly', 'Quiet', 'वाक्पटु', 'स्पष्टभाषी', 'मूक', 'अस्पष्ट', 'शांत', 'ವಾಕ್ಪಟು', 'ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡುವ', 'ಮೂಕ', 'ಅಸ್ಪಷ್ಟ', 'ಮೌನ'],
    ['Enormous', 'Huge', 'Tiny', 'Small', 'Minute', 'विशाल', 'बहुत बड़ा', 'छोटा', 'लघु', 'सूक्ष्म', 'ಬೃಹತ್', 'ಅಗಾಧ', 'ಚಿಕ್ಕ', 'ಸಣ್ಣ', 'ಅತಿಸೂಕ್ಷ್ಮ'],
    ['Procrastinate', 'Delay', 'Hurry', 'Rush', 'Hasten', 'टालमटोल', 'विलंब', 'जल्दी', 'भागना', 'शीघ्र', 'ಮುಂದೂಡು', 'ವಿಳಂಬ', 'ಆತುರ', 'ಓಡು', 'ತ್ವರಿತ'],
    ['Jubilant', 'Ecstatic', 'Sad', 'Gloomy', 'Depressed', 'उल्लासित', 'परमानंदी', 'उदास', 'निराशा', 'अवसाद', 'ಉಲ್ಲಾಸಿಕ', 'ಪರಮಾನಂದ', 'ದುಃಖಿತ', 'ಖಿನ್ನ', 'ಖಿನ್ನತೆ'],
    ['Meticulous', 'Careful', 'Sloppy', 'Careless', 'Hasty', 'सूक्ष्म', 'सावधान', 'लापरवाह', 'असावधान', 'जल्दबाज', 'ನಿಖರ', 'ಎಚ್ಚರಿಕೆಯ', 'ಅಸಡ್ಡೆ', 'ಅಜಾಗರೂಕ', 'ಆತುರ'],
    ['Reluctant', 'Hesitant', 'Eager', 'Willing', 'Ready', 'अनिच्छुक', 'हिचकिचाहट', 'उत्सुक', 'इच्छुक', 'तैयार', 'ಹಿಂಜರಿಕೆ', 'ಹಿಂಜರಿಯುವ', 'ಉತ್ಸುಕ', 'ಸಿದ್ಧ', 'ತಯಾರ'],
    ['Vivid', 'Bright', 'Dull', 'Dark', 'Faded', 'जीवंत', 'चमकदार', 'धुंधला', 'अंधेरा', 'फीका', 'ಜೀವಂತ', 'ಪ್ರಕಾಶಮಾನ', 'ಮಂದ', 'ಕತ್ತಲೆ', 'ಮಸುಕಾದ'],
];

// Odd-one-out: [items, answer, wrong1, wrong2, wrong3, hi...] — answer is the odd one
const oddOnes: [string, string[], string, string, string, string, string[], string, string, string, string, string[], string, string, string, string][] = [
    [['Dog', 'Cat', 'Parrot', 'Elephant', 'Sparrow'], 'Sparrow', 'Dog', 'Cat', 'Elephant', ['कुत्ता', 'बिल्ली', 'तोता', 'हाथी', 'गौरैया'], 'गौरैया', 'कुत्ता', 'बिल्ली', 'हाथी', ['ನಾಯಿ', 'ಬೆಕ್ಕು', 'ಗಿಳಿ', 'ಆನೆ', 'ಗುಬ್ಬಚ್ಚಿ'], 'ಗುಬ್ಬಚ್ಚಿ', 'ನಾಯಿ', 'ಬೆಕ್ಕು', 'ಆನೆ'],
    [['Apple', 'Mango', 'Carrot', 'Banana', 'Grape'], 'Carrot', 'Apple', 'Mango', 'Grape', ['सेब', 'आम', 'गाजर', 'केला', 'अंगूर'], 'गाजर', 'सेब', 'आम', 'अंगूर', ['ಸೇಬು', 'ಮಾವು', 'ಕ್ಯಾರೆಟ್', 'ಬಾಳೆ', 'ದ್ರಾಕ್ಷಿ'], 'ಕ್ಯಾರೆಟ್', 'ಸೇಬು', 'ಮಾವು', 'ದ್ರಾಕ್ಷಿ'],
    [['Rose', 'Lily', 'Oak', 'Jasmine', 'Tulip'], 'Oak', 'Rose', 'Lily', 'Tulip', ['गुलाब', 'लिली', 'ओक', 'चमेली', 'ट्यूलिप'], 'ओक', 'गुलाब', 'लिली', 'ट्यूलिप', ['ಗುಲಾಬಿ', 'ಲಿಲ್ಲಿ', 'ಓಕ್', 'ಮಲ್ಲಿಗೆ', 'ಟ್ಯೂಲಿಪ್'], 'ಓಕ್', 'ಗುಲಾಬಿ', 'ಲಿಲ್ಲಿ', 'ಟ್ಯೂಲಿಪ್'],
    [['Violin', 'Guitar', 'Drum', 'Flute', 'Sitar'], 'Drum', 'Violin', 'Guitar', 'Sitar', ['वायलिन', 'गिटार', 'ढोल', 'बांसुरी', 'सितार'], 'ढोल', 'वायलिन', 'गिटार', 'सितार', ['ವಯಲಿನ್', 'ಗಿಟಾರ್', 'ಡ್ರಮ್', 'ಕೊಳಲು', 'ಸಿತಾರ್'], 'ಡ್ರಮ್', 'ವಯಲಿನ್', 'ಗಿಟಾರ್', 'ಸಿತಾರ್'],
    [['Mercury', 'Venus', 'Moon', 'Mars', 'Jupiter'], 'Moon', 'Mercury', 'Venus', 'Jupiter', ['बुध', 'शुक्र', 'चंद्रमा', 'मंगल', 'बृहस्पति'], 'चंद्रमा', 'बुध', 'शुक्र', 'बृहस्पति', ['ಬುಧ', 'ಶುಕ್ರ', 'ಚಂದ್ರ', 'ಮಂಗಳ', 'ಗುರು'], 'ಚಂದ್ರ', 'ಬುಧ', 'ಶುಕ್ರ', 'ಗುರು'],
    [['Hammer', 'Saw', 'Screwdriver', 'Pencil', 'Wrench'], 'Pencil', 'Hammer', 'Saw', 'Wrench', ['हथौड़ा', 'आरा', 'पेचकस', 'पेंसिल', 'रिंच'], 'पेंसिल', 'हथौड़ा', 'आरा', 'रिंच', ['ಸುತ್ತಿಗೆ', 'ಗರಗಸ', 'ಸ್ಕ್ರೂಡ್ರೈವರ್', 'ಪೆನ್ಸಿಲ್', 'ರಿಂಚ್'], 'ಪೆನ್ಸಿಲ್', 'ಸುತ್ತಿಗೆ', 'ಗರಗಸ', 'ರಿಂಚ್'],
    [['Red', 'Blue', 'Green', 'Sweet', 'Yellow'], 'Sweet', 'Red', 'Blue', 'Green', ['लाल', 'नीला', 'हरा', 'मीठा', 'पीला'], 'मीठा', 'लाल', 'नीला', 'हरा', ['ಕೆಂಪು', 'ನೀಲಿ', 'ಹಸಿರು', 'ಸಿಹಿ', 'ಹಳದಿ'], 'ಸಿಹಿ', 'ಕೆಂಪು', 'ನೀಲಿ', 'ಹಸಿರು'],
    [['Table', 'Chair', 'Sofa', 'Apple', 'Bed'], 'Apple', 'Table', 'Chair', 'Bed', ['मेज', 'कुर्सी', 'सोफा', 'सेब', 'बिस्तर'], 'सेब', 'मेज', 'कुर्सी', 'बिस्तर', ['ಮೇಜು', 'ಕುರ್ಚಿ', 'ಸೋಫಾ', 'ಸೇಬು', 'ಹಾಸಿಗೆ'], 'ಸೇಬು', 'ಮೇಜು', 'ಕುರ್ಚಿ', 'ಹಾಸಿಗೆ'],
    [['Cricket', 'Football', 'Chess', 'Hockey', 'Tennis'], 'Chess', 'Cricket', 'Football', 'Tennis', ['क्रिकेट', 'फुटबॉल', 'शतरंज', 'हॉकी', 'टेनिस'], 'शतरंज', 'क्रिकेट', 'फुटबॉल', 'टेनिस', ['ಕ್ರಿಕೆಟ್', 'ಫುಟ್ಬಾಲ್', 'ಚೆಸ್', 'ಹಾಕಿ', 'ಟೆನಿಸ್'], 'ಚೆಸ್', 'ಕ್ರಿಕೆಟ್', 'ಫುಟ್ಬಾಲ್', 'ಟೆನಿಸ್'],
    [['Lion', 'Tiger', 'Elephant', 'Snake', 'Bear'], 'Snake', 'Lion', 'Tiger', 'Bear', ['शेर', 'बाघ', 'हाथी', 'सांप', 'भालू'], 'सांप', 'शेर', 'बाघ', 'भालू', ['ಸಿಂಹ', 'ಹುಲಿ', 'ಆನೆ', 'ಹಾವು', 'ಕರಡಿ'], 'ಹಾವು', 'ಸಿಂಹ', 'ಹುಲಿ', 'ಕರಡಿ'],
    [['Pen', 'Pencil', 'Eraser', 'Ruler', 'Mango'], 'Mango', 'Pen', 'Pencil', 'Ruler', ['कलम', 'पेंसिल', 'रबर', 'पट्टी', 'आम'], 'आम', 'कलम', 'पेंसिल', 'पट्टी', ['ಪೆನ್', 'ಪೆನ್ಸಿಲ್', 'ರಬ್ಬರ್', 'ಅಳತೆಪಟ್ಟಿ', 'ಮಾವು'], 'ಮಾವು', 'ಪೆನ್', 'ಪೆನ್ಸಿಲ್', 'ಅಳತೆಪಟ್ಟಿ'],
    [['Sun', 'Moon', 'Star', 'Cloud', 'Planet'], 'Cloud', 'Sun', 'Moon', 'Star', ['सूर्य', 'चंद्रमा', 'तारा', 'बादल', 'ग्रह'], 'बादल', 'सूर्य', 'चंद्रमा', 'तारा', ['ಸೂರ್ಯ', 'ಚಂದ್ರ', 'ನಕ್ಷತ್ರ', 'ಮೋಡ', 'ಗ್ರಹ'], 'ಮೋಡ', 'ಸೂರ್ಯ', 'ಚಂದ್ರ', 'ನಕ್ಷತ್ರ'],
];

// Analogies for verbal (correct at index 0)
const analogies: [string, string[], string, string[], string, string[]][] = [
    ['Pen:Writer :: Scalpel:?', ['Surgeon', 'Artist', 'Carpenter', 'Teacher'], 'कलम:लेखक :: स्केलपेल:?', ['सर्जन', 'कलाकार', 'बढ़ई', 'शिक्षक'], 'ಪೆನ್:ಬರಹಗಾರ :: ಸ್ಕಾಲ್ಪೆಲ್:?', ['ಶಸ್ತ್ರಚಿಕಿತ್ಸಕ', 'ಕಲಾವಿದ', 'ಬಡಗಿ', 'ಶಿಕ್ಷಕ']],
    ['Book:Library :: Painting:?', ['Gallery', 'Studio', 'Canvas', 'Frame'], 'किताब:पुस्तकालय :: चित्र:?', ['गैलरी', 'स्टूडियो', 'कैनवास', 'फ्रेम'], 'ಪುಸ್ತಕ:ಗ್ರಂಥಾಲಯ :: ಚಿತ್ರ:?', ['ಗ್ಯಾಲರಿ', 'ಸ್ಟುಡಿಯೋ', 'ಕ್ಯಾನ್ವಾಸ್', 'ಚೌಕಟ್ಟು']],
    ['Teacher:Student :: Doctor:?', ['Patient', 'Nurse', 'Medicine', 'Hospital'], 'शिक्षक:छात्र :: डॉक्टर:?', ['मरीज', 'नर्स', 'दवा', 'अस्पताल'], 'ಶಿಕ್ಷಕ:ವಿದ್ಯಾರ್ಥಿ :: ವೈದ್ಯ:?', ['ರೋಗಿ', 'ನರ್ಸ್', 'ಔಷಧ', 'ಆಸ್ಪತ್ರೆ']],
    ['Flour:Bread :: Clay:?', ['Pot', 'Water', 'Stone', 'Metal'], 'आटा:रोटी :: मिट्टी:?', ['बर्तन', 'पानी', 'पत्थर', 'धातु'], 'ಹಿಟ್ಟು:ರೊಟ್ಟಿ :: ಜೇಡಿಮಣ್ಣು:?', ['ಮಡಕೆ', 'ನೀರು', 'ಕಲ್ಲು', 'ಲೋಹ']],
    ['Seed:Tree :: Egg:?', ['Bird', 'Nest', 'Shell', 'Feather'], 'बीज:पेड़ :: अंडा:?', ['पक्षी', 'घोंसला', 'खोल', 'पंख'], 'ಬೀಜ:ಮರ :: ಮೊಟ್ಟೆ:?', ['ಪಕ್ಷಿ', 'ಗೂಡು', 'ಚಿಪ್ಪು', 'ಗರಿ']],
    ['Cold:Winter :: Hot:?', ['Summer', 'Rain', 'Spring', 'Autumn'], 'ठंड:सर्दी :: गर्मी:?', ['ग्रीष्म', 'बरसात', 'बसंत', 'पतझड़'], 'ಚಳಿ:ಚಳಿಗಾಲ :: ಬಿಸಿ:?', ['ಬೇಸಿಗೆ', 'ಮಳೆ', 'ವಸಂತ', 'ಶರತ್ಕಾಲ']],
    ['Nose:Smell :: Tongue:?', ['Taste', 'Touch', 'Hear', 'See'], 'नाक:गंध :: जीभ:?', ['स्वाद', 'स्पर्श', 'सुनना', 'देखना'], 'ಮೂಗು:ವಾಸನೆ :: ನಾಲಿಗೆ:?', ['ರುಚಿ', 'ಸ್ಪರ್ಶ', 'ಕೇಳು', 'ನೋಡು']],
    ['Iron:Rust :: Copper:?', ['Verdigris', 'Gold', 'Silver', 'Tarnish'], 'लोहा:जंग :: तांबा:?', ['हरिताश्म', 'सोना', 'चांदी', 'कालिमा'], 'ಕಬ್ಬಿಣ:ತುಕ್ಕು :: ತಾಮ್ರ:?', ['ಹಸಿರು ತುಕ್ಕು', 'ಚಿನ್ನ', 'ಬೆಳ್ಳಿ', 'ಕಪ್ಪು']],
];

export function generateVerbalQuestions(): IQQuestionRaw[] {
    const qs: IQQuestionRaw[] = []; let n = 0;
    const id = () => `vi${String(++n).padStart(3, '0')}`;

    // Antonym questions
    for (const [w, ans, w1, w2, w3, hiW, hiAns, hiW1, hiW2, hiW3, knW, knAns, knW1, knW2, knW3] of antonyms) {
        qs.push(makeQ(id(), 'medium',
            [`Opposite of "${w}"?`, 'Find the antonym.', [ans, w1, w2, w3]],
            [`"${hiW}" का विपरीत?`, 'विलोम शब्द खोजें।', [hiAns, hiW1, hiW2, hiW3]],
            [`"${knW}" ನ ವಿರುದ್ಧ?`, 'ವಿರುದ್ಧಾರ್ಥ ಕಂಡುಹಿಡಿಯಿರಿ.', [knAns, knW1, knW2, knW3]]));
    }

    // Synonym questions
    for (const [w, ans, w1, w2, w3, hiW, hiAns, hiW1, hiW2, hiW3, knW, knAns, knW1, knW2, knW3] of synonyms) {
        qs.push(makeQ(id(), 'hard',
            [`Word most similar to "${w}"?`, 'Find the synonym.', [ans, w1, w2, w3]],
            [`"${hiW}" का समानार्थी?`, 'समानार्थी शब्द खोजें।', [hiAns, hiW1, hiW2, hiW3]],
            [`"${knW}" ಗೆ ಸಮಾನಾರ್ಥ?`, 'ಸಮಾನಾರ್ಥ ಕಂಡುಹಿಡಿಯಿರಿ.', [knAns, knW1, knW2, knW3]]));
    }

    // Odd-one-out questions
    for (const [enItems, ans, w1, w2, w3, hiItems, hiAns, hiW1, hiW2, hiW3, knItems, knAns, knW1, knW2, knW3] of oddOnes) {
        qs.push(makeQ(id(), 'easy',
            [`Which does NOT belong? ${enItems.join(', ')}`, 'Find the odd one out.', [ans, w1, w2, w3]],
            [`कौन अलग है? ${hiItems.join(', ')}`, 'बेमेल खोजें।', [hiAns, hiW1, hiW2, hiW3]],
            [`ಯಾವುದು ಸೇರುವುದಿಲ್ಲ? ${knItems.join(', ')}`, 'ಬೇರೆಯದನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.', [knAns, knW1, knW2, knW3]]));
    }

    // Verbal analogies
    for (const [enT, enO, hiT, hiO, knT, knO] of analogies) {
        qs.push(makeQ(id(), 'medium',
            [enT, 'Find the analogous relationship.', enO],
            [hiT, 'अनुरूप संबंध खोजें।', hiO],
            [knT, 'ಸಾದೃಶ್ಯ ಸಂಬಂಧ ಕಂಡುಹಿಡಿಯಿರಿ.', knO]));
    }

    return qs;
}
