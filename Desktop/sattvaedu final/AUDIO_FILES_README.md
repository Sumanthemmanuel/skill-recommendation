# Audio Files Structure for Assessment Questions

This document explains how to organize and use the pre-recorded audio files for the mental wellness assessment.

## Directory Structure

All audio files should be placed in the `public/audio/questions/` directory:

```
public/
└── audio/
    └── questions/
        ├── q1-en.mp3    (English version of Question 1)
        ├── q1-hi.mp3    (Hindi version of Question 1)
        ├── q1-kn.mp3    (Kannada version of Question 1)
        ├── q2-en.mp3
        ├── q2-hi.mp3
        ├── q2-kn.mp3
        ├── q3-en.mp3
        ├── q3-hi.mp3
        ├── q3-kn.mp3
        ...
        ├── q15-en.mp3
        ├── q15-hi.mp3
        └── q15-kn.mp3
```

## File Naming Convention

Each audio file follows this pattern:
- `q{NUMBER}-{LANGUAGE}.mp3`

Where:
- `{NUMBER}` = Question number (1-15)
- `{LANGUAGE}` = Language code:
  - `en` = English
  - `hi` = Hindi (हिंदी)
  - `kn` = Kannada (ಕನ್ನಡ)

## Total Files Required

- **15 questions** × **3 languages** = **45 audio files** total

## Audio File Paths in Code

The audio paths are stored in the `questions.ts` file for each question:

```typescript
{
    id: 'q1',
    number: 1,
    title: "...",
    hindiTitle: "...",
    kannadaTitle: "...",
    audio: '/audio/questions/q1-en.mp3',        // English audio
    hindiAudio: '/audio/questions/q1-hi.mp3',   // Hindi audio
    kannadaAudio: '/audio/questions/q1-kn.mp3', // Kannada audio
    // ... rest of question data
}
```

## How to Add Your Pre-recorded Audio Files

1. **Create the directory structure:**
   ```bash
   mkdir -p public/audio/questions
   ```

2. **Add your audio files** to `public/audio/questions/` following the naming convention above.

3. **Verify all files are present:**
   - Question 1: q1-en.mp3, q1-hi.mp3, q1-kn.mp3
   - Question 2: q2-en.mp3, q2-hi.mp3, q2-kn.mp3
   - ...
   - Question 15: q15-en.mp3, q15-hi.mp3, q15-kn.mp3

## Audio Requirements

### Technical Specifications
- **Format:** MP3 (recommended) or M4A/WAV
- **Bitrate:** 64-128 kbps (sufficient for voice)
- **Sample Rate:** 44.1 kHz
- **Channels:** Mono (recommended for voice) or Stereo
- **File Size:** Keep under 500KB per file if possible

### Content Guidelines
Each audio file should contain:
- Clear pronunciation of the question title
- Natural pace (not too fast or slow)
- Professional or warm, comforting tone
- Optional: Brief pause before starting the question

## Language-Specific Audio Content

### English (en)
Read the `title` field from each question

### Hindi (hi)
Read the `hindiTitle` field from each question

### Kannada (kn)
Read the `kannadaTitle` field from each question

## Question Reference

Here are the questions for each audio file:

### Q1 - Emotional Well-being
- **English:** "It's common for moods to fluctuate. Over the past two weeks, how typical have the following feelings been for you?"
- **Hindi:** "पिछले दो हफ्तों में आपका मूड कैसा रहा है?"
- **Kannada:** "ಮನಸ್ಥಿತಿಗಳು ಏರುಪೇರಾಗುವುದು ಸಾಮಾನ್ಯ. ಕಳೆದ ಎರಡು ವಾರಗಳಲ್ಲಿ, ಈ ಕೆಳಗಿನ ಭಾವನೆಗಳು ನಿಮಗೆ ಎಷ್ಟು ವಿಶಿಷ್ಟವಾಗಿವೆ?"

### Q2 - Anxiety & Worry
- **English:** "Many students experience worries about academics, friendships, or what comes next. In the past month, how often have you felt nervous, anxious, or on edge?"
- **Hindi:** "पिछले महीने आप कितनी बार चिंतित या बेचैन महसूस किए?"
- **Kannada:** "ಹಲವು ವಿದ್ಯಾರ್ಥಿಗಳು ತಮ್ಮ ಶೈಕ್ಷಣಿಕ ಸ್ಥಿತಿ, ಸ್ನೇಹ ಅಥವಾ ಮುಂದೆ ಏನಾಗಲಿದೆ ಎಂಬುದರ ಬಗ್ಗೆ ಚಿಂತೆ ಮಾಡುತ್ತಾರೆ. ಕಳೆದ ತಿಂಗಳಲ್ಲಿ, ನೀವು ಎಷ್ಟು ಬಾರಿ ಆತಂಕ, ಅಥವಾ ಒತ್ತಡವನ್ನು ಅನುಭವಿಸಿದ್ದೀರಿ?"

*(Continue for all 15 questions - see `src/lib/questions.ts` for complete list)*

## Usage in Application

The application will automatically select the correct audio file based on:
1. The current question being displayed
2. The user's selected language

The audio playback component (to be implemented) will use:
```typescript
const currentAudio = currentLanguage === 'kn' ? question.kannadaAudio :
                     currentLanguage === 'hi' ? question.hindiAudio :
                     question.audio;
```

## Next Steps

To implement audio playback in the Assessment component:
1. Add an audio player component/button
2. Load the appropriate audio file based on language
3. Add play/pause controls
4. Optional: Auto-play when question appears
5. Optional: Show audio waveform or visual indicator

---

**Note:** All audio file paths are relative to the `public` directory and will be accessible at runtime via `/audio/questions/q{N}-{lang}.mp3`
