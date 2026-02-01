import type { Question, CrisisResource } from './types';

export const CRISIS_RESOURCES: CrisisResource[] = [
    {
        name: 'iCall - TISS',
        phone: '9152987821',
        description: 'Psychosocial helpline by Tata Institute of Social Sciences',
        available: 'Mon-Sat, 8am-10pm'
    },
    {
        name: 'Vandrevala Foundation',
        phone: '1860-2662-345',
        description: 'Free 24/7 mental health support',
        available: '24/7'
    },
    {
        name: 'NIMHANS',
        phone: '080-46110007',
        description: 'National Institute of Mental Health helpline',
        available: 'Mon-Sat, 9am-5pm'
    },
    {
        name: 'Crisis Text Line',
        phone: 'Text HOME to 741741',
        description: 'Free, 24/7 text-based mental health support',
        available: '24/7'
    }
];

export const QUESTIONS: Question[] = [
    {
        id: 'q1',
        number: 1,
        domain: 'mood',
        category: 'Emotional Well-being',
        categoryIcon: 'mood',
        title: "It's common for moods to fluctuate. Over the past two weeks, how typical have the following feelings been for you?",
        hindiTitle: 'मनोदशा का उतार-चढ़ाव होना स्वाभाविक है। पिछले दो हफ़्तों में निम्नलिखित भावनाएँ आपके लिए कितनी सामान्य या परिचित रही हैं?',
        kannadaTitle: 'ಮನಸ್ಥಿತಿಗಳು ಏರುಪೇರಾಗುವುದು ಸಾಮಾನ್ಯ. ಕಳೆದ ಎರಡು ವಾರಗಳಲ್ಲಿ, ಈ ಕೆಳಗಿನ ಭಾವನೆಗಳು ನಿಮಗೆ ಎಷ್ಟು ವಿಶಿಷ್ಟವಾಗಿವೆ?',
        description: 'A feeling of sadness or "low mood" that lingers, a sense of emptiness, or feelings of hopelessness about the future.',
        hindiDescription: 'उदासी या "निम्न मनोदशा" की भावना जो बनी रहती है, खालीपन की भावना, या भविष्य के बारे में निराशा की भावनाएं।',
        kannadaDescription: 'ದುಃಖ ಅಥವಾ "ನಿರಾಸೆ" ಯ ಭಾವನೆ ಉಳಿಯುವುದು, ಖಾಲಿತನದ  ಭಾವನೆ, ಅಥವಾ ಭವಿಷ್ಯದ ಬಗ್ಗೆ ಹತಾಶೆಯ ಭಾವನೆಗಳು.',
        audio: '/audio/questions/q1-en.mp3',
        hindiAudio: '/audio/questions/q1-hi.mp3',
        kannadaAudio: '/audio/questions/q1-kn.mp3',
        sensitivityLevel: 0.6,
        isCritical: false,
        options: [
            { id: 'q1_0', value: 0, label: 'Not at all', hindiLabel: 'बिल्कुल नहीं', kannadaLabel: 'ಇಲ್ಲವೇ ಇಲ್ಲ', icon: 'sentiment_satisfied', description: 'Rarely experience these feelings' },
            { id: 'q1_1', value: 1, label: 'Several days', hindiLabel: 'कुछ दिन', kannadaLabel: 'ಕೆಲವು ದಿನ', icon: 'sentiment_neutral', description: 'Occasional low moments' },
            { id: 'q1_2', value: 2, label: 'More than half the days', hindiLabel: 'आधे से ज्यादा दिन', kannadaLabel: 'ಅರ್ಧಕ್ಕಿಂತ ಹೆಚ್ಚು ದಿನ', icon: 'sentiment_dissatisfied', description: 'Frequent low feelings' },
            { id: 'q1_3', value: 3, label: 'Nearly every day', hindiLabel: 'लगभग हर दिन', kannadaLabel: 'ಪ್ರತಿ ದಿನ', icon: 'sentiment_very_dissatisfied', description: 'Persistent feelings' },
            { id: 'q1_skip', value: -1, label: 'Prefer not to answer', hindiLabel: 'जवाब देना नहीं चाहता/चाहती', kannadaLabel: 'ಉತ್ತರಿಸಲು ಬಯಸುವುದಿಲ್ಲ', icon: 'do_not_disturb' }
        ]
    },
    {
        id: 'q2',
        number: 2,
        domain: 'anxiety',
        category: 'Anxiety & Worry',
        categoryIcon: 'psychology',
        title: 'Many students experience worries about academics, friendships, or what comes next. In the past month, how often have you felt nervous, anxious, or on edge?',
        hindiTitle: 'अक्सर छात्रों को पढ़ाई, मित्रता या आने वाले समय को लेकर चिंता हो सकती है। पिछले महीने में आपने घबराहट, चिंता या बेचैनी कितनी बार अनुभव की है?',
        kannadaTitle: 'ಹಲವು ವಿದ್ಯಾರ್ಥಿಗಳು ತಮ್ಮ ಶೈಕ್ಷಣಿಕ ಸ್ಥಿತಿ, ಸ್ನೇಹ ಅಥವಾ ಮುಂದೆ ಏನಾಗಲಿದೆ ಎಂಬುದರ ಬಗ್ಗೆ ಚಿಂತೆ ಮಾಡುತ್ತಾರೆ. ಕಳೆದ ತಿಂಗಳಲ್ಲಿ, ನೀವು ಎಷ್ಟು ಬಾರಿ ಆತಂಕ, ಅಥವಾ ಒತ್ತಡವನ್ನು ಅನುಭವಿಸಿದ್ದೀರಿ?',
        description: 'Think about your overall level of anxiety regarding studies, relationships, or future plans.',
        hindiDescription: 'अध्ययन, संबंधों या भविष्य की योजनाओं के बारे में अपनी चिंता के समग्र स्तर के बारे में सोचें।',
        kannadaDescription: 'ಅಧ್ಯಯನ, ಸಂಬಂಧಗಳು ಅಥವಾ ಭವಿಷ್ಯದ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ನಿಮ್ಮ ಒಟ್ಟಾರೆ ಆತಂಕದ ಮಟ್ಟವನ್ನು ಚಿಂತಿಸಿ.',
        audio: '/audio/questions/q2-en.mp3',
        hindiAudio: '/audio/questions/q2-hi.mp3',
        kannadaAudio: '/audio/questions/q2-kn.mp3',
        sensitivityLevel: 0.5,
        isCritical: false,
        options: [
            { id: 'q2_0', value: 0, label: 'Not at all', hindiLabel: 'बिल्कुल नहीं', kannadaLabel: 'ಇಲ್ಲವೇ ಇಲ್ಲ', icon: 'spa', description: 'Feeling calm and centered' },
            { id: 'q2_1', value: 1, label: 'Occasionally', hindiLabel: 'कभी-कभी', kannadaLabel: 'ಕೆಲವೊಮ್ಮೆ', icon: 'waves', description: 'Mild, infrequent worry' },
            { id: 'q2_2', value: 2, label: 'Frequently', hindiLabel: 'अक्सर', kannadaLabel: 'ಆಗಾಗ್ಗೆ', icon: 'trending_up', description: 'Regular anxious feelings' },
            { id: 'q2_3', value: 3, label: 'Almost constantly', hindiLabel: 'लगभग हमेशा', kannadaLabel: 'ಯಾವಾಗಲೂ', icon: 'warning', description: 'Persistent anxiety' },
            { id: 'q2_skip', value: -1, label: 'Prefer not to answer', hindiLabel: 'जवाब देना नहीं चाहता/चाहती', kannadaLabel: 'ಉತ್ತರಿಸಲು ಬಯಸುವುದಿಲ್ಲ', icon: 'do_not_disturb' }
        ]
    },
    {
        id: 'q3',
        number: 3,
        domain: 'anxiety',
        category: 'Physical Anxiety',
        categoryIcon: 'favorite',
        title: 'Sometimes anxiety or stress can show up in our bodies. How often have you experienced physical symptoms when feeling stressed or anxious?',
        hindiTitle: 'कई बार चिंता या तनाव का असर हमारे शरीर पर भी पड़ता है। तनाव या चिंता महसूस करते समय आपने शारीरिक लक्षण कितनी बार अनुभव किए हैं?',
        kannadaTitle: 'ಕೆಲವೊಮ್ಮೆ ನಮ್ಮ ದೇಹದಲ್ಲಿ ಆತಂಕ ಅಥವಾ ಒತ್ತಡದಿಂದ ವಿವಿಧ ದೈಹಿಕ ಲಕ್ಷಣಗಳು ವ್ಯಕ್ತವಾಗಬಹುದು. ನೀವು ಆತಂಕ ಅಥವಾ ಒತ್ತಡ ಅನುಭವಿಸಿದ ಸಂದರ್ಭಗಳಲ್ಲಿ ಇಂತಹ ದೈಹಿಕ ಲಕ್ಷಣಗಳನ್ನು ಎಷ್ಟು ಬಾರಿ ಗಮನಿಸಿದ್ದೀರಿ?',
        description: 'Things like a racing heart, shortness of breath, shakiness, or sweating.',
        hindiDescription: 'जैसे दिल का तेज धड़कना, सांस फूलना, कंपकंपी, या पसीना आना।',
        kannadaDescription: 'ಹೃ ದಯ ವೇಗವಾಗಿ ಬಡಿಯುವುದು, ಉಸಿರಾಟ ತೊಂದರೆ, ನಡುಕ, ಅಥವಾ ಬೆವರುವುದು.',
        audio: '/audio/questions/q3-en.mp3',
        hindiAudio: '/audio/questions/q3-hi.mp3',
        kannadaAudio: '/audio/questions/q3-kn.mp3',
        sensitivityLevel: 0.5,
        isCritical: false,
        options: [
            { id: 'q3_0', value: 0, label: 'Never', hindiLabel: 'कभी नहीं', kannadaLabel: 'ಎಂದೂ ಇಲ್ಲ', icon: 'check_circle', description: 'No physical symptoms' },
            { id: 'q3_1', value: 1, label: 'Sometimes', hindiLabel: 'कभी-कभी', kannadaLabel: 'ಕೆಲವೊಮ್ಮೆ', icon: 'timelapse', description: 'Rare occurrences' },
            { id: 'q3_2', value: 2, label: 'Often', hindiLabel: 'अक्सर', kannadaLabel: 'ಆಗಾಗ್ಗೆ', icon: 'autorenew', description: 'Regular physical symptoms' },
            { id: 'q3_3', value: 3, label: 'Very often', hindiLabel: 'बहुत बार', kannadaLabel: 'ಬಹಳ ಬಾರಿ', icon: 'priority_high', description: 'Frequent physical manifestations' },
            { id: 'q3_skip', value: -1, label: 'Prefer not to answer', hindiLabel: 'जवाब देना नहीं चाहता/चाहती', kannadaLabel: 'ಉತ್ತರಿಸಲು ಬಯಸುವುದಿಲ್ಲ', icon: 'do_not_disturb' }
        ]
    },
    {
        id: 'q4',
        number: 4,
        domain: 'sleep',
        category: 'Daily Rhythm',
        categoryIcon: 'bedtime',
        title: 'Sleep is a key part of health. How would you describe your sleep over the past month?',
        hindiTitle: 'स्वास्थ्य के लिए अच्छी नींद बहुत ज़रूरी है। पिछले एक महीने में अपनी नींद को आप कैसे वर्णन करेंगे?',
        kannadaTitle: 'ಉತ್ತಮ ಆರೋಗ್ಯಕ್ಕಾಗಿ ಗುಣಮಟ್ಟದ ನಿದ್ರೆ ಅತ್ಯಂತ ಮುಖ್ಯ. ಕಳೆದ ಒಂದು ತಿಂಗಳಿನಲ್ಲಿ ನಿಮ್ಮ ನಿದ್ರೆಯ ಗುಣಮಟ್ಟವನ್ನು ನೀವು ಹೇಗೆ ವರ್ಣಿಸುತ್ತೀರಿ?',
        description: 'Consider both the quality of your sleep and your ability to fall asleep or stay asleep.',
        hindiDescription: 'अपनी नींद की गुणवत्ता और सोने या सोते रहने की क्षमता दोनों पर विचार करें।',
        kannadaDescription: 'ನಿಮ್ಮ ನಿದ್ರೆಯ ಗುಣಮಟ್ಟ ಮತ್ತು ನಿದ್ದೆ ಬರುವ ಅಥವಾ ನಿದ್ರೆಯಲ್ಲಿ ಉಳಿಯುವ ಸಾಮರ್ಥ್ಯ ಎರಡನ್ನೂ ಪರಿಗಣಿಸಿ.',
        audio: '/audio/questions/q4-en.mp3',
        hindiAudio: '/audio/questions/q4-hi.mp3',
        kannadaAudio: '/audio/questions/q4-kn.mp3',
        sensitivityLevel: 0.4,
        isCritical: false,
        options: [
            { id: 'q4_0', value: 0, label: 'Restful and consistent', hindiLabel: 'आरामदायक और नियमित', kannadaLabel: 'ಚೆನ್ನಾಗಿ ಮತ್ತು ನಿಯಮಿತವಾಗಿ', icon: 'wb_sunny', description: 'I wake up feeling refreshed' },
            { id: 'q4_1', value: 1, label: 'Generally okay, with occasional trouble', hindiLabel: 'ठीक-ठाक, कभी-कभी परेशानी', kannadaLabel: 'ಸಾಮಾನ್ಯವಾಗಿ ಸರಿ, ಕೆಲವೊಮ್ಮೆ ತೊಂದರೆ', icon: 'nights_stay', description: 'Manageable interruptions' },
            { id: 'q4_2', value: 2, label: 'Frequently disrupted or unsatisfying', hindiLabel: 'अक्सर बाधित या असंतोषजनक', kannadaLabel: 'ಆಗಾಗ್ಗೆ ಅಡಚಣೆಯಾಗುತ್ತದೆ', icon: 'airline_seat_flat', description: 'Hard to get good rest' },
            { id: 'q4_3', value: 3, label: 'Very poor and difficult', hindiLabel: 'बहुत खराब और कठिन', kannadaLabel: 'ಬಹಳ ಕಷ್ಟ ಮತ್ತು ಕೆಟ್ಟದು', icon: 'visibility_off', description: 'Almost no quality sleep' },
            { id: 'q4_skip', value: -1, label: 'Prefer not to answer', hindiLabel: 'जवाब देना नहीं चाहता/चाहती', kannadaLabel: 'ಉತ್ತರಿಸಲು ಬಯಸುವುದಿಲ್ಲ', icon: 'do_not_disturb' }
        ]
    },
    {
        id: 'q5',
        number: 5,
        domain: 'intrusive_thoughts',
        category: 'Thought Patterns',
        categoryIcon: 'lightbulb',
        title: 'Some people get stuck on thoughts that are intrusive and cause worry. How familiar does this feel to you?',
        hindiTitle: 'कभी-कभी दिमाग़ में ऐसी बातें अटक जाती हैं जो बार-बार परेशान करती हैं। आपको यह अनुभव कितना पहचानने योग्य लगता है?',
        kannadaTitle: 'ಕೆಲಸಮಯದಲ್ಲಿ ಅನಿರೀಕ್ಷಿತ ಮತ್ತು ಅತಿಯಾಗಿ ಕಾಡುವ ಚಿಂತನೆಗಳು ಮನಸ್ಸಿನಲ್ಲಿ ಅಂಟಿಕೊಂಡು ಕಳವಳ ಉಂಟುಮಾಡಬಹುದು. ಈ ರೀತಿಯ ಅನುಭವ ನಿಮಗೆ ಎಷ್ಟು ಆಗಾಗ ಎದುರಾಗುತ್ತದೆ ಎಂದು ತಿಳಿಸಿ?',
        description: 'Concerns about safety, order, or making mistakes that come to mind unwanted.',
        hindiDescription: 'सुरक्षा, व्यवस्था, या गलतियाँ करने के बारे में चिंताएँ जो अनचाहे मन में आती हैं।',
        kannadaDescription: 'ಸುರಕ್ಷತೆ, ಕ್ರಮ ಅಥವಾ ತಪ್ಪುಗಳ ಬಗ್ಗೆ ಅನಿರೀಕ್ಷಿತವಾಗಿ ಮನಸ್ಸಿಗೆ ಬರುವ ಚಿಂತೆಗಳು.',
        audio: '/audio/questions/q6-en.aac',
        hindiAudio: '/audio/questions/q5-hi.mp3',
        kannadaAudio: '/audio/questions/q5-kn.mp3',
        sensitivityLevel: 0.6,
        isCritical: false,
        options: [
            { id: 'q5_0', value: 0, label: 'Not familiar at all', hindiLabel: 'बिल्कुल परिचित नहीं', kannadaLabel: 'ಎಂದೂ ಬರಲೇ ಇಲ್ಲ', icon: 'cloud', description: 'Thoughts flow freely' },
            { id: 'q5_1', value: 1, label: 'Slightly familiar', hindiLabel: 'थोड़ा परिचित', kannadaLabel: 'ವಿರಳವಾಗಿ ಬಂದವು', icon: 'cloud_queue', description: 'Occasional stuck thoughts' },
            { id: 'q5_2', value: 2, label: 'Moderately familiar', hindiLabel: 'मध्यम परिचित', kannadaLabel: 'ಸಾಕಷ್ಟು ಬಾರಿ', icon: 'cloud_circle', description: 'Regular occurrence' },
            { id: 'q5_3', value: 3, label: 'Very familiar', hindiLabel: 'बहुत परिचित', kannadaLabel: 'ಬಹಳ ಆಗಾಗ್ಗೆ', icon: 'cloud_done', description: 'Frequent intrusive thoughts' },
            { id: 'q5_skip', value: -1, label: 'Prefer not to answer', hindiLabel: 'जवाब देना नहीं चाहता/चाहती', kannadaLabel: 'ಹೇಳಲಾರೆ', icon: 'do_not_disturb' }
        ]
    },
    {
        id: 'q6',
        number: 6,
        domain: 'intrusive_thoughts',
        category: 'Behavioral Patterns',
        categoryIcon: 'repeat',
        title: 'Some people feel a strong urge to do certain routines or behaviors to manage unease. How much does this resonate with you?',
        hindiTitle: 'कुछ लोग बेचैनी कम करने के लिए कुछ खास आदतें या तौर-तरीके बार-बार करने की तीव्र इच्छा महसूस करते हैं। यह अनुभव आपसे कितना मेल खाता है?',
        kannadaTitle: 'ಒತ್ತಡ ಅಥವಾ ಅಸಮಾಧಾನವನ್ನು ನಿಯಂತ್ರಿಸಲು ಕೆಲವು ನಿಗದಿತ ರೂಢಿಗಳು ಅಥವಾ ವರ್ತನೆಗಳನ್ನು ಮಾಡುವ ಆಂತರಿಕ ಒತ್ತಾಯ ಕೆಲವರಿಗೆ ತೀವ್ರವಾಗಿರುತ್ತದೆ. ಈ ಅನುಭವ ನಿಮಗೆ ಎಷ್ಟರ ಮಟ್ಟಿಗೆ ಸಂಬಂಧಿಸುತ್ತದೆ?',
        description: 'Like checking, rearranging, or cleaning repeatedly.',
        hindiDescription: 'जैसे बार-बार जाँचना, पुनर्व्यवस्थित करना, या साफ करना।',
        kannadaDescription: 'ಪದೇ ಪದೇ ಪರೀಕ್ಷಿಸುವುದು, ಮರುಹೊಂದಿಸುವುದು ಅಥವಾ ಸ್ವಚ್ಛಗೊಳಿಸುವಂತಹವು.',
        audio: '/audio/questions/q5-en.aac',
        hindiAudio: '/audio/questions/q6-hi.mp3',
        kannadaAudio: '/audio/questions/q6-kn.mp3',
        sensitivityLevel: 0.6,
        isCritical: false,
        options: [
            { id: 'q6_0', value: 0, label: 'Does not resonate', hindiLabel: 'कोई संबंध नहीं', kannadaLabel: 'ಅಂತೇನೂ ಇಲ್ಲ', icon: 'radio_button_unchecked', description: 'Not my experience' },
            { id: 'q6_1', value: 1, label: 'Resonates a little', hindiLabel: 'थोड़ा संबंध', kannadaLabel: 'ಕೆಲವೊಮ್ಮೆ ಮಾತ್ರ', icon: 'lens', description: 'Slight recognition' },
            { id: 'q6_2', value: 2, label: 'Resonates somewhat', hindiLabel: 'कुछ हद तक संबंध', kannadaLabel: 'ಸಾಕಷ್ಟು ಬಾರಿ', icon: 'adjust', description: 'Moderate recognition' },
            { id: 'q6_3', value: 3, label: 'Resonates strongly', hindiLabel: 'पूरी तरह संबंध', kannadaLabel: 'ಬಹಳ ಆಗಾಗ್ಗೆ', icon: 'radio_button_checked', description: 'Strong identification' },
            { id: 'q6_skip', value: -1, label: 'Prefer not to answer', hindiLabel: 'जवाब देना नहीं चाहता/चाहती', kannadaLabel: 'ಹೇಳಲಾರೆ', icon: 'do_not_disturb' }
        ]
    },
    {
        id: 'q7',
        number: 7,
        domain: 'body_image',
        category: 'Body & Self-Image',
        categoryIcon: 'accessibility',
        title: 'Our relationship with food and body image is personal and can be complex. How much have these concerns been on your mind recently?',
        hindiTitle: 'खाना और शरीर की छवि के साथ हमारा रिश्ता बहुत व्यक्तिगत होता है और कभी-कभी जटिल भी हो सकता है। हाल ही में ये चिंताएँ आपके मन में कितनी बार आई हैं?',
        kannadaTitle: 'ಆಹಾರ ಮತ್ತು ದೇಹದ ಆಕೃತಿಯ ಕುರಿತ ನಮ್ಮ ಭಾವನೆಗಳು ವೈಯಕ್ತಿಕವಾಗಿರುತ್ತವೆ ಮತ್ತು ಕೆಲವೊಮ್ಮೆ ಜಟಿಲವೂ ಆಗಿರಬಹುದು. ಇತ್ತೀಚಿಗೆ ಈ ಚಿಂತೆಗಳು ನಿಮ್ಮ ಮನಸ್ಸಿನಲ್ಲಿ ಎಷ್ಟು ಹೆಚ್ಚು ಸ್ಥಳ ಪಡೆದಿವೆ?',
        description: 'Concerns about weight, body image, or eating habits affecting your behavior.',
        hindiDescription: 'वजन, शरीर की छवि, या खाने की आदतों के बारे में चिंताएं जो आपके व्यवहार को प्रभावित करती हैं।',
        kannadaDescription: 'ತೂಕ, ದೇಹ ರೂಪ ಅಥವಾ ಆಹಾರ ಅಭ್ಯಾಸಗಳ ಬಗ್ಗೆ ಚಿಂತೆಗಳು ನಿಮ್ಮ ವರ್ತನೆಯ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುತ್ತವೆ.',
        audio: '/audio/questions/q7-en.mp3',
        hindiAudio: '/audio/questions/q7-hi.mp3',
        kannadaAudio: '/audio/questions/q7-kn.mp3',
        sensitivityLevel: 0.7,
        isCritical: false,
        options: [
            { id: 'q7_0', value: 0, label: 'Not at all', hindiLabel: 'बिल्कुल नहीं', kannadaLabel: 'ಚಿಂತಿಸುವುದೇ ಇಲ್ಲ', icon: 'sentiment_satisfied', description: 'Comfortable with my body' },
            { id: 'q7_1', value: 1, label: 'A little', hindiLabel: 'थोड़ा', kannadaLabel: 'ಸ್ವಲ್ಪಷ್ಟು ಮಾತ್ರ', icon: 'sentiment_neutral', description: 'Minor concerns' },
            { id: 'q7_2', value: 2, label: 'A moderate amount', hindiLabel: 'मध्यम मात्रा', kannadaLabel: 'ಸಾಕಷ್ಟು ಚಿಂತಿಸುತ್ತೇನೆ', icon: 'sentiment_dissatisfied', description: 'Regular concerns' },
            { id: 'q7_3', value: 3, label: 'A great deal', hindiLabel: 'बहुत ज्यादा', kannadaLabel: 'ಬಹಳ ಹೆಚ್ಚು', icon: 'sentiment_very_dissatisfied', description: 'Significant preoccupation' },
            { id: 'q7_skip', value: -1, label: 'Prefer not to answer', hindiLabel: 'जवाब देना नहीं चाहता/चाहती', kannadaLabel: 'ಹೇಳಲಾರೆ', icon: 'do_not_disturb' }
        ]
    },
    {
        id: 'q8',
        number: 8,
        domain: 'digital_wellness',
        category: 'Digital Life',
        categoryIcon: 'smartphone',
        title: 'Digital life is a big part of our world. How would you describe your relationship with your phone or internet use?',
        hindiTitle: 'डिजिटल जीवन हमारे दिन-प्रतिदिन के जीवन का बड़ा हिस्सा बन गया है। अपने फ़ोन या इंटरनेट के उपयोग के साथ अपने रिश्ते को आप कैसे वर्णन करेंगे?',
        kannadaTitle: 'ಡಿಜಿಟಲ್ ಯುಗದಲ್ಲಿ ಫೋನ್ ಮತ್ತು ಇಂಟರ್ನೆಟ್ ನಮ್ಮ ಜೀವನದ ಅವಿಭಾಜ್ಯ ಅಂಗವಾಗಿದೆ. ಈ ಬಳಕೆಯೊಂದಿಗೆ ಇರುವ ನಿಮ್ಮ ನಡವಳಿಕೆ ಅಥವಾ ಸಂಬಂಧವನ್ನು ನೀವು ಹೇಗೆ ವರ್ಣಿಸುತ್ತೀರಿ?',
        description: 'Consider time spent, feelings when disconnected, or if it interferes with other plans.',
        hindiDescription: 'बिताए गए समय, डिस्कनेक्ट होने पर भावनाओं, या यह अन्य योजनाओं में बाधा डालता है या नहीं, पर विचार करें।',
        kannadaDescription: 'ವ್ಯಯಿಸಿದ ಸಮಯ, ಸಂಪರ್ಕ ಕಡಿತಗೊಂಡಾಗ ಭಾವನೆಗಳು ಅಥವಾ ಇತರ ಯೋಜನೆಗಳಿಗೆ ಅಡಚಣೆಯಾಗುತ್ತದೆಯೇ ಎಂಬುದನ್ನು ಪರಿಗಣಿಸಿ.',
        audio: '/audio/questions/q8-en.mp3',
        hindiAudio: '/audio/questions/q8-hi.mp3',
        kannadaAudio: '/audio/questions/q8-kn.mp3',
        sensitivityLevel: 0.4,
        isCritical: false,
        options: [
            { id: 'q8_0', value: 0, label: 'Mostly balanced and intentional', hindiLabel: 'संतुलित और जानबूझकर', kannadaLabel: 'ಸಮತೋಲಿತ ಮತ್ತು ಶಾಂತ', icon: 'balance', description: 'Healthy digital habits' },
            { id: 'q8_1', value: 1, label: 'Sometimes more than I intend', hindiLabel: 'कभी-कभी इरादे से ज्यादा', kannadaLabel: 'ಕೆಲವೊಮ್ಮೆ ಅತಿಯಾಗುತ್ತದೆ', icon: 'hourglass_empty', description: 'Occasional overuse' },
            { id: 'q8_2', value: 2, label: 'Often hard to disconnect from', hindiLabel: 'अक्सर डिस्कनेक्ट करना मुश्किल', kannadaLabel: 'ಆಗಾಗ್ಗೆ ಬಿಡಲಾರೆ', icon: 'phonelink_lock', description: 'Difficulty limiting use' },
            { id: 'q8_3', value: 3, label: 'A significant source of stress or interference', hindiLabel: 'तनाव या हस्तक्षेप का बड़ा स्रोत', kannadaLabel: 'ದೊಡ್ಡ ಒತ್ತಡದ ಮೂಲ', icon: 'phone_disabled', description: 'Problematic usage patterns' },
            { id: 'q8_skip', value: -1, label: 'Prefer not to answer', hindiLabel: 'जवाब देना नहीं चाहता/चाहती', kannadaLabel: 'ಹೇಳಲಾರೆ', icon: 'do_not_disturb' }
        ]
    },
    {
        id: 'q9',
        number: 9,
        domain: 'attention',
        category: 'Focus & Attention',
        categoryIcon: 'center_focus_strong',
        title: 'Everyone has moments of distraction. How challenging have you found it lately to focus your attention on tasks?',
        hindiTitle: 'ध्यान भटकना सभी के साथ कभी-कभी होता है। हाल ही में आपको काम पर ध्यान केंद्रित करना कितना चुनौतीपूर्ण लगा है?',
        kannadaTitle: 'ಎಲ್ಲರಿಗೂ ಕೆಲವೊಮ್ಮೆ ಗಮನ ಬೇರೆಡೆ ಹೋಗುವುದು ಸಾಮಾನ್ಯ. ಇತ್ತೀಚೆಗೆ ಕಾರ್ಯಗಳಲ್ಲಿ ಗಮನ ಕೇಂದ್ರೀಕರಿಸುವುದು ನಿಮಗೆ ಎಷ್ಟು ಕಷ್ಟವಾಗಿದೆ?',
        description: 'Focus on tasks you need to do, even when you try.',
        hindiDescription: 'उन कार्यों पर ध्यान केंद्रित करें जो आपको करने हैं, भले ही आप प्रयास करें।',
        kannadaDescription: 'ನೀವು ಪ್ರಯತ್ನಿಸಿದರೂ ಸಹ ಮಾಡಬೇಕಾದ ಕಾರ್ಯಗಳ ಮೇಲೆ ಗಮನ ನೀಡಿ.',
        audio: '/audio/questions/q9-en.mp3',
        hindiAudio: '/audio/questions/q9-hi.mp3',
        kannadaAudio: '/audio/questions/q9-kn.aac',
        sensitivityLevel: 0.4,
        isCritical: false,
        options: [
            { id: 'q9_0', value: 0, label: 'Not challenging', hindiLabel: 'चुनौतीपूर्ण नहीं', kannadaLabel: 'ಸುಲಭವಾಗಿ ನಿಲ್ಲುತ್ತದೆ', icon: 'check', description: 'Easy to concentrate' },
            { id: 'q9_1', value: 1, label: 'Slightly challenging', hindiLabel: 'थोड़ा चुनौतीपूर्ण', kannadaLabel: 'ಸ್ವಲ್ಪ ಅಲೆದಾಡುತ್ತದೆ', icon: 'remove', description: 'Minor difficulties' },
            { id: 'q9_2', value: 2, label: 'Moderately challenging', hindiLabel: 'मध्यम चुनौतीपूर्ण', kannadaLabel: 'ಆಗಾಗ್ಗೆ ಚದುರುತ್ತದೆ', icon: 'unfold_more', description: 'Regular focus issues' },
            { id: 'q9_3', value: 3, label: 'Very challenging', hindiLabel: 'बहुत चुनौतीपूर्ण', kannadaLabel: 'ಬಹಳ ಕಷ್ಟ, ಒಂದೆಡೆ ನಿಲ್ಲದು', icon: 'unfold_less', description: 'Significant difficulty' },
            { id: 'q9_skip', value: -1, label: 'Prefer not to answer', hindiLabel: 'जवाब देना नहीं चाहता/चाहती', kannadaLabel: 'ಹೇಳಲಾರೆ', icon: 'do_not_disturb' }
        ]
    },
    {
        id: 'q10',
        number: 10,
        domain: 'crisis',
        category: 'Safety & Well-being',
        categoryIcon: 'health_and_safety',
        title: 'We ask this question because we care about every student\'s safety. In the past month, how often have you had thoughts that life is not worth living or of causing harm to yourself?',
        hindiTitle: 'हम यह प्रश्न इसलिए पूछते हैं क्योंकि हर छात्र की सुरक्षा हमारे लिए महत्वपूर्ण है। पिछले एक महीने में आपको कितनी बार ऐसा लगा कि जीवन जीने लायक नहीं है, या अपने-आप को नुकसान पहुँचाने के विचार आए?',
        kannadaTitle: 'ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿಯ ಸುರಕ್ಷತೆಯನ್ನು ಗಮನದಲ್ಲಿಟ್ಟು ಈ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಲಾಗುತ್ತದೆ. ಕಳೆದ ತಿಂಗಳಲ್ಲಿ, ಜೀವನವು ಮೌಲ್ಯವಾಗಿಲ್ಲವೆಂಬ ಯೋಚನೆಗಳು ಅಥವಾ ಸ್ವಯಂ ಹಾನಿ ಮಾಡಿಕೊಳ್ಳುವ ಬಗ್ಗೆ ಯಾವುದೇ ಚಿಂತನೆಗಳು ನಿಮಗೆ ಎಷ್ಟು ಬಾರಿ ಬಂದಿದೆ?',
        description: 'Your honest answer helps us provide the right support. There is no judgment here.',
        hindiDescription: 'आपका ईमानदार उत्तर हमें सही समर्थन प्रदान करने में मदद करता है। यहाँ कोई निर्णय नहीं है।',
        kannadaDescription: 'ನಿಮ್ಮ ಪ್ರಾಮಾಣಿಕ ಉತ್ತರವು ಸರಿಯಾದ ಬೆಂಬಲ ಒದಗಿಸಲು ನಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಇಲ್ಲಿ ಯಾವುದೇ ತೀರ್ಪು ಇಲ್ಲ.',
        audio: '/audio/questions/q10-en.mp3',
        hindiAudio: '/audio/questions/q10-hi.mp3',
        kannadaAudio: '/audio/questions/q10-kn.mp3',
        sensitivityLevel: 1.0,
        isCritical: true,
        options: [
            { id: 'q10_0', value: 0, label: 'Never', hindiLabel: 'कभी नहीं', kannadaLabel: 'ಎಂದೂ ಬರಲೇ ಇಲ್ಲ', icon: 'favorite', description: 'No such thoughts' },
            { id: 'q10_1', value: 1, label: 'Rarely', hindiLabel: 'शायद ही कभी', kannadaLabel: 'ಬಹಳ ವಿರಳವಾಗಿ', icon: 'favorite_border', description: 'Very infrequent thoughts' },
            { id: 'q10_2', value: 2, label: 'Sometimes', hindiLabel: 'कभी-कभी', kannadaLabel: 'ಕೆಲವು ಕ್ಷಣಗಳಲ್ಲಿ', icon: 'warning', description: 'Occasional thoughts' },
            { id: 'q10_3', value: 3, label: 'Often', hindiLabel: 'अक्सर', kannadaLabel: 'ಆಗಾಗ್ಗೆ ಬರುತ್ತವೆ', icon: 'error', description: 'Frequent thoughts' },
            { id: 'q10_skip', value: -1, label: 'Prefer not to answer', hindiLabel: 'जवाब देना नहीं चाहता/चाहती', kannadaLabel: 'ಹೇಳಲಾರೆ', icon: 'do_not_disturb' }
        ]
    },
    {
        id: 'q11',
        number: 11,
        domain: 'social_connection',
        category: 'Connection',
        categoryIcon: 'people',
        title: 'Feeling connected is important. How often have you felt a sense of loneliness or disconnection from people around you recently?',
        hindiTitle: 'जुड़ाव महसूस करना बहुत जरूरी है। हाल ही में, अपने आस-पास के लोगों से अलग या अकेला महसूस करना आपको कितनी बार हुआ है?',
        kannadaTitle: 'ಸಂಬಂಧಿತವಾಗಿರುವ ಭಾವನೆ ಮಾನಸಿಕ ಆರೋಗ್ಯಕ್ಕೆ ಬಹಳ ಪ್ರಮುಖ. ಇತ್ತೀಚಿನ ದಿನಗಳಲ್ಲಿ, ನಿಮ್ಮ ಸುತ್ತಲಿನವರಿಂದ ದೂರವಾಗಿರುವಂತಹ ಅಥವಾ ಒಂಟಿತನದ ಅನುಭವ ನಿಮಗೆ ಎಷ್ಟು ಬಾರಿ ಉಂಟಾಯಿತು?',
        description: 'Think about your sense of belonging and connection with others.',
        hindiDescription: 'अपने लगाव की भावना और दूसरों के साथ संबंध के बारे में सोचें।',
        kannadaDescription: 'ನಿಮ್ಮ ಸೇರುವಿಕೆಯ ಭಾವನೆ ಮತ್ತು ಇತರರೊಂದಿಗೆ ಸಂಪರ್ಕದ ಬಗ್ಗೆ ಯೋಚಿಸಿ.',
        audio: '/audio/questions/q11-en.mp3',
        hindiAudio: '/audio/questions/q11-hi.mp3',
        kannadaAudio: '/audio/questions/q11-kn.mp3',
        sensitivityLevel: 0.5,
        isCritical: false,
        options: [
            { id: 'q11_0', value: 0, label: 'Rarely or never', hindiLabel: 'शायद ही कभी या कभी नहीं', kannadaLabel: 'ಎಂದೂ ಏಕಾಂಗಿಯಾಗಲಿಲ್ಲ', icon: 'groups', description: 'Feel well-connected' },
            { id: 'q11_1', value: 1, label: 'Sometimes', hindiLabel: 'कभी-कभी', kannadaLabel: 'ಕೆಲವು ಕ್ಷಣಗಳಲ್ಲಿ', icon: 'group', description: 'Occasional loneliness' },
            { id: 'q11_2', value: 2, label: 'Often', hindiLabel: 'अक्सर', kannadaLabel: 'ಬಹಳ ಸಾರಿ', icon: 'person', description: 'Frequent disconnection' },
            { id: 'q11_3', value: 3, label: 'Almost always', hindiLabel: 'लगभग हमेशा', kannadaLabel: 'ಸದಾ ಒಂಟಿತನದಲ್ಲಿ', icon: 'person_outline', description: 'Persistent loneliness' },
            { id: 'q11_skip', value: -1, label: 'Prefer not to answer', hindiLabel: 'जवाब देना नहीं चाहता/चाहती', kannadaLabel: 'ಹೇಳಲಾರೆ', icon: 'do_not_disturb' }
        ]
    },
    {
        id: 'q12',
        number: 12,
        domain: 'academic_burnout',
        category: 'Academic Well-being',
        categoryIcon: 'school',
        title: 'Academic life can be demanding. How often have you felt emotionally drained, unmotivated, or "burned out" from your studies?',
        hindiTitle: 'शैक्षणिक जीवन कई बार बहुत थकाने वाला हो सकता है। हाल ही में आपने कितनी बार भावनात्मक रूप से थका हुआ, बिना प्रेरणा के, या पढ़ाई से "बर्नआउट" महसूस किया है?',
        kannadaTitle: 'ಶೈಕ್ಷಣಿಕ ಜೀವನವು ಕೆಲವು ಸಂದರ್ಭಗಳಲ್ಲಿ ಹೆಚ್ಚಿನ ಒತ್ತಡ ಮತ್ತು ಶ್ರಮವನ್ನು ಬೇಕಾಗಿಸುತ್ತದೆ. ಕಳೆದ ದಿನಗಳಲ್ಲಿ ಭಾವನಾತ್ಮಕ ದಣಿವು, ಉತ್ಸಾಹದ ಕೊರತೆ, ಅಥವಾ ಅಧ್ಯಯನದಿಂದ ಸಂಪೂರ್ಣ ಬೇಸತ್ತುಹೋಗಿರುವ ("ಬರ್ನ್‌ಔಟ್") ಅನುಭವ ನಿಮಗೆ ಎಷ್ಟು ಬಾರಿ ಉಂಟಾಯಿತು?',
        description: 'Even after resting.',
        hindiDescription: 'आराम करने के बाद भी।',
        kannadaDescription: 'ವಿಶ್ರಾಂತಿ ಪಡೆದ ನಂತರವೂ ಸಹ.',
        audio: '/audio/questions/q12-en.mp3',
        hindiAudio: '/audio/questions/q12-hi.mp3',
        kannadaAudio: '/audio/questions/q12-kn.mp3',
        sensitivityLevel: 0.5,
        isCritical: false,
        options: [
            { id: 'q12_0', value: 0, label: 'Rarely or never', hindiLabel: 'शायद ही कभी या कभी नहीं', kannadaLabel: 'ಎಂದೂ ದಣಿದಿಲ್ಲ', icon: 'battery_full', description: 'Good energy levels' },
            { id: 'q12_1', value: 1, label: 'Occasionally', hindiLabel: 'कभी-कभी', kannadaLabel: 'ಕೆಲವೊಮ್ಮೆ ಮಾತ್ರ', icon: 'battery_std', description: 'Some fatigue' },
            { id: 'q12_2', value: 2, label: 'Frequently', hindiLabel: 'अक्सर', kannadaLabel: 'ಬಹಳ ಸಾರಿ', icon: 'battery_alert', description: 'Regular exhaustion' },
            { id: 'q12_3', value: 3, label: 'Most of the time', hindiLabel: 'ज्यादातर समय', kannadaLabel: 'ಬಹುತೇಕ ಎಲ್ಲಾ ಸಮಯದಲ್ಲೂ', icon: 'battery_0_bar', description: 'Persistent burnout' },
            { id: 'q12_skip', value: -1, label: 'Prefer not to answer', hindiLabel: 'जवाब देना नहीं चाहता/चाहती', kannadaLabel: 'ಹೇಳಲಾರೆ', icon: 'do_not_disturb' }
        ]
    },
    {
        id: 'q13',
        number: 13,
        domain: 'physical_symptoms',
        category: 'Physical Health',
        categoryIcon: 'healing',
        title: 'Stress can sometimes manifest physically. How often have you experienced unexplained physical discomforts lately?',
        hindiTitle: 'तनाव कई बार शरीर में बिना वजह होने वाली तकलीफ़ों के रूप में दिखाई दे सकता है। हाल ही में आपको कितनी बार ऐसी शारीरिक असुविधाएँ महसूस हुई हैं जिनका कारण स्पष्ट नहीं था?',
        kannadaTitle: 'ಒತ್ತಡದ ಪರಿಣಾಮ ದೇಹದಲ್ಲಿ ಸ್ಪಷ್ಟ ಕಾರಣವಿಲ್ಲದ ಅಸಹಜತೆಗಳು ಕಾಣಿಸಿಕೊಳ್ಳುವುದು ಸಾಮಾನ್ಯ. ಇತ್ತೀಚಿನ ದಿನಗಳಲ್ಲಿ ಇಂತಹ ದೈಹಿಕ ಅಸಹಜತೆಗಳನ್ನು ನೀವು ಎಷ್ಟು ಬಾರಿ ಅನುಭವಿಸಿದ್ದೀರಿ?',
        description: 'Headaches, stomach issues, muscle tension, or other bodily discomforts.',
        hindiDescription: 'सिरदर्द, पेट की समस्याएं, मांसपेशियों में तनाव, या अन्य शारीरिक असुविधाएं।',
        kannadaDescription: 'ತಲೆನೋವು, ಹೊಟ್ಟೆ ಸಮಸ್ಯೆಗಳು, ಸ್ನಾಯು ಒತ್ತಡ ಅಥವಾ ಇತರ ಶಾರೀರಿಕ ಅಸ್ವಸ್ಥತೆಗಳು.',
        audio: '/audio/questions/q13-en.mp3',
        hindiAudio: '/audio/questions/q13-hi.mp3',
        kannadaAudio: '/audio/questions/q13-kn.mp3',
        sensitivityLevel: 0.4,
        isCritical: false,
        options: [
            { id: 'q13_0', value: 0, label: 'Not at all', hindiLabel: 'बिल्कुल नहीं', kannadaLabel: 'ಎಂದೂ ಇಲ್ಲ', icon: 'favorite', description: 'Feeling healthy' },
            { id: 'q13_1', value: 1, label: 'A few times', hindiLabel: 'कुछ बार', kannadaLabel: 'ಕೆಲವು ಕ್ಷಣಗಳಲ್ಲಿ', icon: 'healing', description: 'Occasional symptoms' },
            { id: 'q13_2', value: 2, label: 'Quite often', hindiLabel: 'काफी बार', kannadaLabel: 'ಬಹಳ ಸಾರಿ', icon: 'medical_services', description: 'Regular discomfort' },
            { id: 'q13_3', value: 3, label: 'Very frequently', hindiLabel: 'बहुत अक्सर', kannadaLabel: 'ಅನೇಕ ಬಾರಿ', icon: 'local_hospital', description: 'Frequent physical issues' },
            { id: 'q13_skip', value: -1, label: 'Prefer not to answer', hindiLabel: 'जवाब देना नहीं चाहता/चाहती', kannadaLabel: 'ಹೇಳಲಾರೆ', icon: 'do_not_disturb' }
        ]
    },
    {
        id: 'q14',
        number: 14,
        domain: 'substance_use',
        category: 'Coping Mechanisms',
        categoryIcon: 'local_bar',
        title: 'People cope with stress in different ways. How often, if ever, have you used substances as a way to manage stress or difficult feelings?',
        hindiTitle: 'लोग तनाव से निपटने के लिए अलग-अलग तरीके अपनाते हैं। आपने तनाव या कठिन भावनाओं से निपटने के लिए कितनी बार किसी पदार्थ का उपयोग किया है (यदि किया हो)?',
        kannadaTitle: 'ಒತ್ತಡ ಮತ್ತು ಭಾವನಾತ್ಮಕ ಕಷ್ಟಗಳನ್ನು ನಿಭಾಯಿಸಲು ಜನರು ವಿಭಿನ್ನ ವಿಧಾನಗಳನ್ನು ಅನುಸರಿಸುತ್ತಾರೆ. ಇತ್ತೀಚಿನ ದಿನಗಳಲ್ಲಿ, ಒತ್ತಡ ನಿವಾರಣೆಯ ಸಲುವಾಗಿ ನೀವು ಯಾವುದಾದರೂ ಪದಾರ್ಥಗಳನ್ನು ಬಳಸಿರುವುದು ಎಷ್ಟು ಬಾರಿ ಸಂಭವಿಸಿದೆ?',
        description: 'Substances like alcohol, tobacco, or other drugs.',
        hindiDescription: 'शराब, तंबाकू या अन्य नशीले पदार्थ।',
        kannadaDescription: 'ಮದ್ಯ, ತಂಬಾಕು ಅಥವಾ ಇತರ ಮಾದಕ ದ್ರವ್ಯಗಳು.',
        audio: '/audio/questions/q14-en.mp3',
        hindiAudio: '/audio/questions/q14-hi.mp3',
        kannadaAudio: '/audio/questions/q14-kn.mp3',
        sensitivityLevel: 0.8,
        isCritical: false,
        options: [
            { id: 'q14_0', value: 0, label: 'Never', hindiLabel: 'कभी नहीं', kannadaLabel: 'ಎಂದೂ ಮುಟ್ಟಿಲ್ಲ', icon: 'block', description: 'Do not use substances' },
            { id: 'q14_1', value: 1, label: 'Rarely', hindiLabel: 'शायद ही कभी', kannadaLabel: 'ಬಹಳ ವಿರಳವಾಗಿ', icon: 'lens', description: 'Very occasional use' },
            { id: 'q14_2', value: 2, label: 'Sometimes', hindiLabel: 'कभी-कभी', kannadaLabel: 'ಕೆಲವು ಸಾರಿ', icon: 'more_horiz', description: 'Occasional use for coping' },
            { id: 'q14_3', value: 3, label: 'Often', hindiLabel: 'अक्सर', kannadaLabel: 'ಆಗಾಗ್ಗೆ ಬಳಸಿದೆ', icon: 'priority_high', description: 'Regular use for coping' },
            { id: 'q14_skip', value: -1, label: 'Prefer not to answer', hindiLabel: 'जवाब देना नहीं चाहता/चाहती', kannadaLabel: 'ಹೇಳಲಾರೆ', icon: 'do_not_disturb' }
        ]
    },
    {
        id: 'q15',
        number: 15,
        domain: 'trauma',
        category: 'Past Experiences',
        categoryIcon: 'history',
        title: 'Past difficult experiences can sometimes continue to affect us. To what degree do memories from past stressful or traumatic events still impact your daily life?',
        hindiTitle: 'बीते हुए कठिन अनुभव कभी-कभी हमें आगे भी प्रभावित करते रहते हैं। हाल में, पिछले तनावपूर्ण या आघातजनक घटनाओं की यादें आपके दैनिक जीवन को कितनी प्रभावित कर रही हैं?',
        kannadaTitle: 'ಹಿಂದಿನ ಒತ್ತಡದ ಅಥವಾ ಆಘಾತಕಾರಿ ಅನುಭವಗಳು ಹಲವು ಬಾರಿ ದೀರ್ಘಕಾಲಿಕ ಪರಿಣಾಮಗಳನ್ನು ಬೀರಬಹುದು. ಇಂತಹ ಘಟನೆಗಳ ಸ್ಮೃತಿಗಳು ಇಂದಿಗೂ ನಿಮ್ಮ ದೈನಂದಿನ ಜೀವನದ ಮೇಲೆ ಯಾವ ಮಟ್ಟಿಗೆ ಪರಿಣಾಮ ಬೀರುತ್ತಿವೆ ಎಂದು ನೀವು ಹೇಳುತ್ತೀರಿ?',
        description: 'Memories or emotions from past events affecting your feelings of safety.',
        hindiDescription: 'पिछली घटनाओं की यादें या भावनाएं जो आपकी सुरक्षा की भावनाओं को प्रभावित करती हैं।',
        kannadaDescription: 'ಹಿಂದಿನ ಘಟನೆಗಳ ನೆನಪುಗಳು ಅಥವಾ ಭಾವನೆಗಳು ನಿಮ್ಮ ಸುರಕ್ಷತೆಯ ಭಾವನೆಗಳ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುತ್ತವೆ.',
        audio: '/audio/questions/q15-en.mp3',
        hindiAudio: '/audio/questions/q15-hi.mp3',
        kannadaAudio: '/audio/questions/q15-kn.aac',
        sensitivityLevel: 0.9,
        isCritical: false,
        options: [
            { id: 'q15_0', value: 0, label: 'Not at all', hindiLabel: 'बिल्कुल नहीं', kannadaLabel: 'ಯಾವ ಪರಿಣಾಮವೂ ಇಲ್ಲ', icon: 'check_circle', description: 'Past does not affect present' },
            { id: 'q15_1', value: 1, label: 'A little', hindiLabel: 'थोड़ा', kannadaLabel: 'ಸ್ವಲ್ಪಷ್ಟು ಮಾತ್ರ', icon: 'radio_button_checked', description: 'Minor impact' },
            { id: 'q15_2', value: 2, label: 'A moderate amount', hindiLabel: 'मध्यम मात्रा में', kannadaLabel: 'ಸಾಕಷ್ಟು ಪರಿಣಾಮ', icon: 'adjust', description: 'Noticeable impact' },
            { id: 'q15_3', value: 3, label: 'A lot', hindiLabel: 'बहुत ज्यादा', kannadaLabel: 'ಬಹಳ ಆಳವಾದ ಪರಿಣಾಮ', icon: 'error_outline', description: 'Significant ongoing impact' },
            { id: 'q15_skip', value: -1, label: 'Prefer not to answer', hindiLabel: 'जवाब देना नहीं चाहता/चाहती', kannadaLabel: 'ಹೇಳಲಾರೆ', icon: 'do_not_disturb' }
        ]
    }
];

export const TOTAL_QUESTIONS = QUESTIONS.length;

export const DOMAIN_LABELS: Record<string, string> = {
    mood: 'Mood & Depression',
    anxiety: 'Anxiety',
    sleep: 'Sleep Quality',
    intrusive_thoughts: 'Intrusive Thoughts',
    body_image: 'Body Image',
    digital_wellness: 'Digital Wellness',
    attention: 'Focus & Attention',
    crisis: 'Safety',
    social_connection: 'Social Connection',
    academic_burnout: 'Academic Burnout',
    physical_symptoms: 'Physical Symptoms',
    substance_use: 'Substance Use',
    trauma: 'Past Experiences'
};

export const DOMAIN_LABELS_KANNADA: Record<string, string> = {
    mood: 'ಮನಸ್ಥಿತಿ ಮತ್ತು ಖಿನ್ನತೆ',
    anxiety: 'ಆತಂಕ',
    sleep: 'ನಿದ್ರೆಯ ಗುಣಮಟ್ಟ',
    intrusive_thoughts: 'ಅನಿರೀಕ್ಷಿತ ಯೋಚನೆಗಳು',
    body_image: 'ದೇಹದ ಆಕೃತಿ',
    digital_wellness: 'ಡಿಜಿಟಲ್ ಆರೋಗ್ಯ',
    attention: 'ಗಮನ ಮತ್ತು ಏಕಾಗ್ರತೆ',
    crisis: 'ಸುರಕ್ಷತೆ',
    social_connection: 'ಸಾಮಾಜಿಕ ಸಂಪರ್ಕ',
    academic_burnout: 'ಶೈಕ್ಷಣಿಕ ಬೇಸರ',
    physical_symptoms: 'ದೈಹಿಕ ಲಕ್ಷಣಗಳು',
    substance_use: 'ಮಾದಕ ದ್ರವ್ಯ ಬಳಕೆ',
    trauma: 'ಹಿಂದಿನ ಅನುಭವಗಳು'
};

export const DOMAIN_LABELS_HINDI: Record<string, string> = {
    mood: 'मनोदशा और अवसाद',
    anxiety: 'चिंता',
    sleep: 'नींद की गुणवत्ता',
    intrusive_thoughts: 'अनचाहे विचार',
    body_image: 'शारीरिक छवि',
    digital_wellness: 'डिजिटल स्वास्थ्य',
    attention: 'ध्यान और एकाग्रता',
    crisis: 'सुरक्षा',
    social_connection: 'सामाजिक जुड़ाव',
    academic_burnout: 'पढ़ाई का थकान',
    physical_symptoms: 'शारीरिक लक्षण',
    substance_use: 'नशीले पदार्थों का उपयोग',
    trauma: 'पिछले अनुभव'
};

// Severity level labels for all languages
export const SEVERITY_LABELS: Record<string, string> = {
    low: 'Low',
    moderate: 'Moderate',
    elevated: 'Elevated',
    high: 'High'
};

export const SEVERITY_LABELS_KANNADA: Record<string, string> = {
    low: 'ಕಡಿಮೆ',
    moderate: 'ಮಧ್ಯಮ',
    elevated: 'ಎತ್ತರದ',
    high: 'ಹೆಚ್ಚು'
};

export const SEVERITY_LABELS_HINDI: Record<string, string> = {
    low: 'कम',
    moderate: 'मध्यम',
    elevated: 'उच्च',
    high: 'अधिक'
};

// Unanswered questions label
export const UNANSWERED_LABELS = {
    en: 'unanswered questions',
    kn: 'ಉತ್ತರಿಸದ ಪ್ರಶ್ನೆಗಳು',
    hi: 'अनुत्तरित प्रश्न'
};

export const DOMAIN_WEIGHTS: Record<string, number> = {
    mood: 0.12,
    anxiety: 0.15,
    sleep: 0.10,
    intrusive_thoughts: 0.08,
    body_image: 0.07,
    digital_wellness: 0.06,
    attention: 0.07,
    crisis: 0.12,
    social_connection: 0.08,
    academic_burnout: 0.07,
    physical_symptoms: 0.05,
    substance_use: 0.05,
    trauma: 0.08
};

// Simulated Cronbach's alpha for reliability weighting
export const DOMAIN_RELIABILITY: Record<string, number> = {
    mood: 0.89,
    anxiety: 0.87,
    sleep: 0.82,
    intrusive_thoughts: 0.85,
    body_image: 0.84,
    digital_wellness: 0.78,
    attention: 0.80,
    crisis: 0.92,
    social_connection: 0.83,
    academic_burnout: 0.81,
    physical_symptoms: 0.79,
    substance_use: 0.88,
    trauma: 0.86
};

// Risk level cutoffs (percentage thresholds)
export const RISK_CUTOFFS = {
    low: 25,
    moderate: 50,
    elevated: 75,
    high: 100
};

