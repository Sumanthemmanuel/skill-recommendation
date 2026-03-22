export interface ClubRole {
    role: string;
    responsibility: string;
    selection: string;
}

export interface Activity {
    id: number;
    title: string;
    category: string;
    how: string;
    why: string;
    duration: string;
    materials: string;
    groupSize: string;
}

export interface MonthlyTheme {
    month: string;
    theme: string;
    focus: string;
    activities: string;
    specialEvent: string;
}

export interface RoadmapPhase {
    phase: string;
    title: string;
    items: string[];
}

export const clubStructure: ClubRole[] = [
    { role: "Club Lead", responsibility: "Coordinates sessions, liaises with faculty mentor, manages schedule", selection: "Elected by members" },
    { role: "Wellness Facilitator (2–3)", responsibility: "Leads group activities, manages discussions, ensures safe space", selection: "Trained by Sattva team" },
    { role: "Creative Head", responsibility: "Designs activity materials, manages visual/art activities", selection: "Volunteer" },
    { role: "Outreach Coordinator", responsibility: "Invites new members, handles social media, campus posters", selection: "Volunteer" },
    { role: "Faculty Mentor", responsibility: "Provides guidance, handles escalation, connects to professionals", selection: "Appointed by institution" },
    { role: "Members", responsibility: "Attend sessions, participate in activities, support peers", selection: "Open to all students" }
];

export const registrationChecklist: string[] = [
    "Get approval from the college/school administration",
    "Identify a faculty mentor (psychology/counselling dept preferred)",
    "Recruit 10–15 founding members through campus outreach",
    "Register the club on the Sattva platform (smha.co.in/clubs)",
    "Secure a quiet room/space for weekly sessions (1–1.5 hours)",
    "Conduct an inauguration session with the Sattva assessment as icebreaker",
    "Set up a WhatsApp/Telegram group for session reminders and resources"
];

export const sessionStructure = [
    { time: "0–5 min", segment: "Arrival Bubble", detail: "Soft music plays. Students enter, put phones in a basket, sit in a circle. No talking required — just breathe and settle." },
    { time: "5–15 min", segment: "Opening Ritual", detail: "Guided breathing exercise (Box Breathing / 4-7-8) + one-word check-in: each person shares one word describing how they feel today." },
    { time: "15–40 min", segment: "Core Activity", detail: "The main interactive activity of the week (rotated from the Activity Bank)." },
    { time: "40–55 min", segment: "Open Circle", detail: "Facilitated group sharing. Students can share thoughts, stories, or simply listen. No advice-giving — only listening and validating." },
    { time: "55–65 min", segment: "Closing Calm", detail: "Guided progressive muscle relaxation or body scan meditation. Students lie down or sit comfortably with eyes closed." },
    { time: "65–75 min", segment: "Gratitude Exit", detail: "Each person writes one thing they're grateful for on a sticky note and places it on the 'Gratitude Wall.' Soft high-fives or fist bumps as they leave." }
];

export const groundRules: string[] = [
    "What's shared here stays here",
    "No judgement",
    "No phones",
    "It's okay to pass",
    "Listen to understand, not to respond",
    "Tears are welcome, laughter is too"
];

export const activities: Activity[] = [
    {
        id: 1,
        title: "Silent Drawing Meditation",
        category: "Calming",
        how: "Each student gets a blank paper and a single colour pen. Play soft ambient music. With eyes half-closed, students draw continuous lines, circles, or patterns without lifting the pen for 10 minutes. No planning — just let the hand move.",
        why: "Engages the right brain hemisphere, bypasses analytical thinking, induces a flow state similar to meditation. The non-judgmental nature relieves performance anxiety. Scientifically linked to reduced cortisol levels.",
        duration: "15 min",
        materials: "Paper + pens",
        groupSize: "Any"
    },
    {
        id: 2,
        title: "Worry Stones — Write, Fold, Release",
        category: "Cathartic",
        how: "Each student writes their biggest worry on a small piece of paper. Fold it tiny. Then, as a group, everyone walks outside and buries/places their paper under a stone or in a designated 'worry jar.' A facilitator says: 'You can always come back for it. But for now, let it rest.'",
        why: "Externalisation of anxiety. The physical act of writing, folding, and letting go creates a symbolic separation from the worry. Cognitive Behavioural Therapy (CBT) uses similar 'worry postponement' techniques to reduce rumination.",
        duration: "12 min",
        materials: "Paper strips, jar/stones",
        groupSize: "Any"
    },
    {
        id: 3,
        title: "Sound Bath with Everyday Objects",
        category: "Mesmerising",
        how: "Collect water glasses filled to different levels, steel spoons, and any available containers. Students create gentle rhythmic sounds by tapping glasses, humming in unison, or clapping softly in synchronised patterns. Build from silence → single taps → layered rhythm → crescendo → back to silence.",
        why: "Group rhythm synchronises brainwaves (neural entrainment), reduces anxiety, and creates a sense of collective unity. The focus required to maintain rhythm acts as a natural mindfulness anchor.",
        duration: "15 min",
        materials: "Glasses, water, spoons",
        groupSize: "8–20"
    },
    {
        id: 4,
        title: "The Human Knot (Then Stillness)",
        category: "Energising → Calming",
        how: "Students stand in a tight circle, reach across and grab two different hands. Without letting go, untangle into a circle. Once solved (or after 5 min), immediately sit where they are and close eyes for 2 minutes of complete silence.",
        why: "The physical contact and problem-solving releases endorphins and oxytocin. The abrupt transition to stillness creates a dramatic contrast that amplifies the feeling of calm. Teaches the body that relaxation can follow chaos.",
        duration: "10 min",
        materials: "None",
        groupSize: "8–16"
    },
    {
        id: 5,
        title: "The Compliment Web",
        category: "Connection",
        how: "Sit in a circle with a ball of yarn. One person holds the end, says something kind about another person, and throws the yarn to them. That person holds their section and repeats. Continue until a physical web connects everyone. Hold the web up together — then gently lay it down.",
        why: "Activates the brain's reward system through giving and receiving genuine appreciation. The physical web becomes a visual metaphor for connection. Students see that they are literally held up by each other's kindness.",
        duration: "15 min",
        materials: "Ball of yarn",
        groupSize: "10–20"
    },
    {
        id: 6,
        title: "Barefoot Grounding Walk",
        category: "Sensory Reset",
        how: "If the campus has a garden/lawn, students remove shoes and walk silently on grass for 5 minutes. Focus only on the sensation of feet touching earth — temperature, texture, moisture. End by standing still with eyes closed for 1 minute.",
        why: "'Earthing/grounding' has been shown to reduce cortisol, improve mood, and decrease inflammation. Walking barefoot engages proprioception and forces present-moment awareness — a powerful antidote to overthinking.",
        duration: "8 min",
        materials: "Grass/outdoor area",
        groupSize: "Any"
    },
    {
        id: 7,
        title: "Emotion Colour Mapping",
        category: "Self-Awareness",
        how: "Give students a body outline printed on paper and coloured pencils. Ask: 'If your emotions right now had colours, where would they live in your body?' Students silently colour their body maps. Optional sharing afterwards.",
        why: "Based on somatic experiencing therapy. Helps students locate physical sensations of emotions (tight chest = anxiety, heavy shoulders = stress). Building body-emotion awareness is the first step to emotional regulation.",
        duration: "12 min",
        materials: "Body outline prints, colour pencils",
        groupSize: "Any"
    },
    {
        id: 8,
        title: "Mirror Breathing (Pairs)",
        category: "Deep Calm",
        how: "Students pair up and sit facing each other, 2 feet apart. One person leads a slow breathing pattern (in 4 counts, hold 4, out 6). The partner mirrors. After 3 minutes, switch roles. No talking — only eye contact and synchronised breath.",
        why: "Co-regulation through breathwork. When two nervous systems synchronise, both calm down faster than solo breathing. Eye contact releases oxytocin, building trust and reducing social anxiety.",
        duration: "8 min",
        materials: "None",
        groupSize: "Pairs"
    },
    {
        id: 9,
        title: "The Gratitude Jar Journey",
        category: "Long-term Joy",
        how: "A shared jar lives in the club room. Every session, each student writes one tiny thing they're grateful for and drops it in. At the end of each month, open the jar and read them aloud anonymously.",
        why: "Gratitude practice rewires the brain's negativity bias over time. The delayed reveal creates anticipation and collective joy. Students hear that small, beautiful things matter — and they're not alone in noticing them.",
        duration: "3 min/session, 15 min/month",
        materials: "Jar, paper strips",
        groupSize: "Any"
    },
    {
        id: 10,
        title: "Storytelling in the Dark",
        category: "Profound",
        how: "Dim lights or use curtains. Students sit in a circle with eyes closed. The facilitator begins a calming story (nature-based, fantastical). After 2 minutes, they pause, and the next student continues — adding to the story however they feel. Continue around the circle.",
        why: "Darkness removes self-consciousness and social evaluation anxiety. Collaborative storytelling activates imagination, which is associated with creativity, empathy, and emotional processing.",
        duration: "15 min",
        materials: "Dim room/curtains",
        groupSize: "8–15"
    }
];

export const monthlyCalendar: MonthlyTheme[] = [
    { month: "January", theme: "Fresh Beginnings", focus: "Worry Stones, Gratitude Jar kickoff, Goal Visualisation", activities: "Various", specialEvent: "Club Inauguration Session" },
    { month: "February", theme: "Self-Love", focus: "Compliment Web, Mirror Breathing, Body Mapping", activities: "Various", specialEvent: "Self-Appreciation Letters" },
    { month: "March", theme: "Inner Peace", focus: "Silent Drawing, Sound Bath, Barefoot Walk", activities: "Various", specialEvent: "Campus Meditation Morning" },
    { month: "April", theme: "Connection", focus: "Human Knot, Storytelling, Partner Activities", activities: "Various", specialEvent: "Friendship Appreciation Day" },
    { month: "May", theme: "Exam Wellbeing", focus: "Stress Release techniques, Quick Calm breathing drills", activities: "Various", specialEvent: "Pre-Exam Calm Down Session" },
    { month: "June", theme: "Creative Expression", focus: "Art therapy, Music circle, Poetry writing", activities: "Various", specialEvent: "Creative Showcase" },
    { month: "July", theme: "Emotional Literacy", focus: "Emotion Mapping, Feeling vocab building, Journaling", activities: "Various", specialEvent: "Feelings Fair" },
    { month: "August", theme: "Nature & Mindfulness", focus: "Outdoor sessions, Nature walks, Plant activity", activities: "Various", specialEvent: "Mindful Nature Walk" },
    { month: "September", theme: "Resilience", focus: "Growth mindset stories, Challenge-acceptance, Letter to future self", activities: "Various", specialEvent: "Resilience Stories Circle" },
    { month: "October", theme: "Mental Health Awareness", focus: "Assessment drives, Myth-busting, Guest speaker", activities: "Various", specialEvent: "World Mental Health Day event" },
    { month: "November", theme: "Gratitude", focus: "Gratitude Jar Grand Reveal, Thank-you notes, Kindness chain", activities: "Various", specialEvent: "Gratitude Week" },
    { month: "December", theme: "Celebration & Reflection", focus: "Year reflection, Memory wall, Group celebration", activities: "Various", specialEvent: "Annual Wellbeing Fest" }
];

export const growthRoadmap: RoadmapPhase[] = [
    {
        phase: "PHASE 1",
        title: "FOUNDATION (JAN–JUN 2026)",
        items: [
            "Launch 5 pilot clubs across Belagavi colleges",
            "Train 15 student Wellness Facilitators through Sattva certification",
            "Conduct weekly sessions using the Activity Bank",
            "Run baseline mental health assessments for all members",
            "Establish NIMHANS partnership for clinical validation",
            "Create a Club Starter Kit (digital guide + printable materials)"
        ]
    },
    {
        phase: "PHASE 2",
        title: "EXPANSION (JUL–DEC 2026)",
        items: [
            "Scale to 25 clubs across Karnataka",
            "Launch the Sattva Club App",
            "Conduct first inter-college Mental Health Quiz",
            "Begin collecting anonymised wellbeing data with NIMHANS",
            "Host first Karnataka Student Mental Health Summit",
            "Publish first research paper with NIMHANS"
        ]
    },
    {
        phase: "PHASE 3",
        title: "NATIONAL REACH (2027)",
        items: [
            "Expand to 100+ clubs across 5 states",
            "Launch Sattva Facilitator Certification online course",
            "Introduce AI-powered session recommendations",
            "Create referral pathways to NIMHANS-affiliated professionals",
            "Partner with UGC/AICTE for institutional adoption",
            "Launch multilingual activity content"
        ]
    },
    {
        phase: "PHASE 4",
        title: "IMPACT AT SCALE (2028)",
        items: [
            "Target 500+ clubs with 50,000+ students reached",
            "Clinically validated assessment tools endorsed by NIMHANS",
            "Annual Student Mental Health Report published with national data",
            "Co-host National Student Wellbeing Summit with NIMHANS",
            "Introduce peer counsellor training with clinical institutions",
            "Make every Indian student's life truly golden"
        ]
    }
];

export const nimhansIntegration = [
    { title: "Clinical Validation", detail: "NIMHANS reviews our assessments against DSM-5 / ICD-11. Joint pilot study with 500+ students. Formal endorsement as screening instruments." },
    { title: "Referral Pathway", detail: "At-risk students (high-scoring on Q10) → NIMHANS professionals. Secure data sharing protocol. Follow-up tracking system." },
    { title: "Research Collaboration", detail: "Anonymised data analysis of 50,000+ assessments. Co-authored publications on student trends. Conference presentations." },
    { title: "Training & Content", detail: "NIMHANS experts train our facilitators. Co-developed workshop content. Monthly expert webinars for club members." }
];

