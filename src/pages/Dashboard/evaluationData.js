// src/data/evaluationData.js
const SCORE_MAX = 9;
const LEGACY_SCORE_MAX = 100;

const usesLegacyScale = (values = []) => {
  return values.some((value) => {
    const numeric = Number(value);
    return Number.isFinite(numeric) && numeric > SCORE_MAX + 1;
  });
};

const normalizeScore = (value, legacyScale = false) => {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return 0;
  }

  const scaled = legacyScale ? (numeric / LEGACY_SCORE_MAX) * SCORE_MAX : numeric;
  return Number(Math.max(0, Math.min(SCORE_MAX, scaled)).toFixed(2));
};

const legacyEvaluationData = [
  { date: '2025-07-09', Grammatical: 78, ContextAwareness: 72, Coherence: 75, Cohesion: 70, Clarity: 82, Conciseness: 79, Style: 74, Tone: 76, Spelling: 85, Punctuation: 83, Vocabulary: 77, WordChoice: 79, Readability: 80, Flow: 81, Formatting: 75, Structure: 78, Consistency: 82, Accuracy: 84, Overall: 79 },
  { date: '2025-07-10', Grammatical: 82, ContextAwareness: 76, Coherence: 79, Cohesion: 74, Clarity: 85, Conciseness: 83, Style: 78, Tone: 80, Spelling: 88, Punctuation: 86, Vocabulary: 81, WordChoice: 83, Readability: 84, Flow: 85, Formatting: 79, Structure: 82, Consistency: 85, Accuracy: 87, Overall: 83 },
  { date: '2025-07-11', Grammatical: 75, ContextAwareness: 68, Coherence: 72, Cohesion: 67, Clarity: 79, Conciseness: 76, Style: 71, Tone: 73, Spelling: 82, Punctuation: 80, Vocabulary: 74, WordChoice: 76, Readability: 77, Flow: 78, Formatting: 72, Structure: 75, Consistency: 79, Accuracy: 81, Overall: 76 },
  { date: '2025-07-12', Grammatical: 85, ContextAwareness: 80, Coherence: 82, Cohesion: 78, Clarity: 88, Conciseness: 85, Style: 81, Tone: 83, Spelling: 90, Punctuation: 88, Vocabulary: 84, WordChoice: 86, Readability: 87, Flow: 88, Formatting: 82, Structure: 85, Consistency: 88, Accuracy: 90, Overall: 86 },
  { date: '2025-07-13', Grammatical: 72, ContextAwareness: 65, Coherence: 68, Cohesion: 63, Clarity: 75, Conciseness: 72, Style: 67, Tone: 69, Spelling: 78, Punctuation: 76, Vocabulary: 70, WordChoice: 72, Readability: 73, Flow: 74, Formatting: 68, Structure: 71, Consistency: 75, Accuracy: 77, Overall: 72 },
  { date: '2025-07-14', Grammatical: 80, ContextAwareness: 75, Coherence: 77, Cohesion: 73, Clarity: 84, Conciseness: 81, Style: 76, Tone: 78, Spelling: 87, Punctuation: 85, Vocabulary: 79, WordChoice: 81, Readability: 82, Flow: 83, Formatting: 77, Structure: 80, Consistency: 83, Accuracy: 86, Overall: 81 },
  { date: '2025-07-15', Grammatical: 77, ContextAwareness: 70, Coherence: 73, Cohesion: 69, Clarity: 81, Conciseness: 78, Style: 73, Tone: 75, Spelling: 84, Punctuation: 82, Vocabulary: 76, WordChoice: 78, Readability: 79, Flow: 80, Formatting: 74, Structure: 77, Consistency: 81, Accuracy: 83, Overall: 78 },
  { date: '2025-07-16', Grammatical: 83, ContextAwareness: 78, Coherence: 80, Cohesion: 76, Clarity: 87, Conciseness: 84, Style: 79, Tone: 81, Spelling: 89, Punctuation: 87, Vocabulary: 82, WordChoice: 84, Readability: 85, Flow: 86, Formatting: 80, Structure: 83, Consistency: 86, Accuracy: 88, Overall: 84 },
  { date: '2025-07-17', Grammatical: 70, ContextAwareness: 63, Coherence: 66, Cohesion: 61, Clarity: 73, Conciseness: 70, Style: 65, Tone: 67, Spelling: 76, Punctuation: 74, Vocabulary: 68, WordChoice: 70, Readability: 71, Flow: 72, Formatting: 66, Structure: 69, Consistency: 73, Accuracy: 75, Overall: 70 },
  { date: '2025-07-18', Grammatical: 86, ContextAwareness: 81, Coherence: 83, Cohesion: 79, Clarity: 89, Conciseness: 86, Style: 82, Tone: 84, Spelling: 90, Punctuation: 89, Vocabulary: 85, WordChoice: 87, Readability: 88, Flow: 89, Formatting: 83, Structure: 86, Consistency: 89, Accuracy: 90, Overall: 87 },
  { date: '2025-07-19', Grammatical: 74, ContextAwareness: 67, Coherence: 70, Cohesion: 65, Clarity: 77, Conciseness: 74, Style: 69, Tone: 71, Spelling: 80, Punctuation: 78, Vocabulary: 72, WordChoice: 74, Readability: 75, Flow: 76, Formatting: 70, Structure: 73, Consistency: 77, Accuracy: 79, Overall: 74 },
  { date: '2025-07-20', Grammatical: 81, ContextAwareness: 76, Coherence: 78, Cohesion: 74, Clarity: 86, Conciseness: 83, Style: 78, Tone: 80, Spelling: 88, Punctuation: 86, Vocabulary: 80, WordChoice: 82, Readability: 83, Flow: 84, Formatting: 78, Structure: 81, Consistency: 84, Accuracy: 87, Overall: 82 },
  { date: '2025-07-21', Grammatical: 76, ContextAwareness: 69, Coherence: 72, Cohesion: 68, Clarity: 80, Conciseness: 77, Style: 72, Tone: 74, Spelling: 83, Punctuation: 81, Vocabulary: 75, WordChoice: 77, Readability: 78, Flow: 79, Formatting: 73, Structure: 76, Consistency: 80, Accuracy: 82, Overall: 77 },
  { date: '2025-07-22', Grammatical: 84, ContextAwareness: 79, Coherence: 81, Cohesion: 77, Clarity: 88, Conciseness: 85, Style: 80, Tone: 82, Spelling: 90, Punctuation: 88, Vocabulary: 83, WordChoice: 85, Readability: 86, Flow: 87, Formatting: 81, Structure: 84, Consistency: 87, Accuracy: 89, Overall: 85 },
  { date: '2025-07-23', Grammatical: 69, ContextAwareness: 62, Coherence: 65, Cohesion: 60, Clarity: 72, Conciseness: 69, Style: 64, Tone: 66, Spelling: 75, Punctuation: 73, Vocabulary: 67, WordChoice: 69, Readability: 70, Flow: 71, Formatting: 65, Structure: 68, Consistency: 72, Accuracy: 74, Overall: 69 },
  { date: '2025-07-24', Grammatical: 87, ContextAwareness: 82, Coherence: 84, Cohesion: 80, Clarity: 90, Conciseness: 87, Style: 83, Tone: 85, Spelling: 90, Punctuation: 89, Vocabulary: 86, WordChoice: 88, Readability: 89, Flow: 90, Formatting: 84, Structure: 87, Consistency: 90, Accuracy: 90, Overall: 88 },
  { date: '2025-07-25', Grammatical: 73, ContextAwareness: 66, Coherence: 69, Cohesion: 64, Clarity: 76, Conciseness: 73, Style: 68, Tone: 70, Spelling: 79, Punctuation: 77, Vocabulary: 71, WordChoice: 73, Readability: 74, Flow: 75, Formatting: 69, Structure: 72, Consistency: 76, Accuracy: 78, Overall: 73 },
  { date: '2025-07-26', Grammatical: 88, ContextAwareness: 83, Coherence: 85, Cohesion: 81, Clarity: 90, Conciseness: 88, Style: 84, Tone: 86, Spelling: 90, Punctuation: 90, Vocabulary: 87, WordChoice: 89, Readability: 90, Flow: 90, Formatting: 85, Structure: 88, Consistency: 90, Accuracy: 90, Overall: 89 },
  { date: '2025-07-27', Grammatical: 71, ContextAwareness: 64, Coherence: 67, Cohesion: 62, Clarity: 74, Conciseness: 71, Style: 66, Tone: 68, Spelling: 77, Punctuation: 75, Vocabulary: 69, WordChoice: 71, Readability: 72, Flow: 73, Formatting: 67, Structure: 70, Consistency: 74, Accuracy: 76, Overall: 71 },
  { date: '2025-07-28', Grammatical: 89, ContextAwareness: 84, Coherence: 86, Cohesion: 82, Clarity: 90, Conciseness: 89, Style: 85, Tone: 87, Spelling: 90, Punctuation: 90, Vocabulary: 88, WordChoice: 90, Readability: 90, Flow: 90, Formatting: 86, Structure: 89, Consistency: 90, Accuracy: 90, Overall: 90 },
  { date: '2025-07-29', Grammatical: 68, ContextAwareness: 61, Coherence: 64, Cohesion: 59, Clarity: 71, Conciseness: 68, Style: 63, Tone: 65, Spelling: 74, Punctuation: 72, Vocabulary: 66, WordChoice: 68, Readability: 69, Flow: 70, Formatting: 64, Structure: 67, Consistency: 71, Accuracy: 73, Overall: 68 },
  { date: '2025-07-30', Grammatical: 85, ContextAwareness: 80, Coherence: 82, Cohesion: 78, Clarity: 89, Conciseness: 86, Style: 81, Tone: 83, Spelling: 90, Punctuation: 89, Vocabulary: 84, WordChoice: 86, Readability: 87, Flow: 88, Formatting: 82, Structure: 85, Consistency: 88, Accuracy: 90, Overall: 86 },
  { date: '2025-07-31', Grammatical: 79, ContextAwareness: 73, Coherence: 76, Cohesion: 71, Clarity: 83, Conciseness: 80, Style: 75, Tone: 77, Spelling: 86, Punctuation: 84, Vocabulary: 78, WordChoice: 80, Readability: 81, Flow: 82, Formatting: 76, Structure: 79, Consistency: 83, Accuracy: 85, Overall: 80 },
  { date: '2025-08-01', Grammatical: 72, ContextAwareness: 66, Coherence: 69, Cohesion: 64, Clarity: 76, Conciseness: 73, Style: 68, Tone: 70, Spelling: 79, Punctuation: 77, Vocabulary: 71, WordChoice: 73, Readability: 74, Flow: 75, Formatting: 69, Structure: 72, Consistency: 76, Accuracy: 78, Overall: 73 },
  { date: '2025-08-02', Grammatical: 86, ContextAwareness: 81, Coherence: 83, Cohesion: 79, Clarity: 90, Conciseness: 87, Style: 82, Tone: 84, Spelling: 90, Punctuation: 89, Vocabulary: 85, WordChoice: 87, Readability: 88, Flow: 89, Formatting: 83, Structure: 86, Consistency: 89, Accuracy: 90, Overall: 87 },
  { date: '2025-08-03', Grammatical: 74, ContextAwareness: 67, Coherence: 70, Cohesion: 65, Clarity: 77, Conciseness: 74, Style: 69, Tone: 71, Spelling: 80, Punctuation: 78, Vocabulary: 72, WordChoice: 74, Readability: 75, Flow: 76, Formatting: 70, Structure: 73, Consistency: 77, Accuracy: 79, Overall: 74 },
  { date: '2025-08-04', Grammatical: 83, ContextAwareness: 78, Coherence: 80, Cohesion: 76, Clarity: 88, Conciseness: 85, Style: 80, Tone: 82, Spelling: 90, Punctuation: 88, Vocabulary: 82, WordChoice: 84, Readability: 85, Flow: 86, Formatting: 80, Structure: 83, Consistency: 86, Accuracy: 88, Overall: 84 },
  { date: '2025-08-05', Grammatical: 67, ContextAwareness: 60, Coherence: 63, Cohesion: 58, Clarity: 70, Conciseness: 67, Style: 62, Tone: 64, Spelling: 73, Punctuation: 71, Vocabulary: 65, WordChoice: 67, Readability: 68, Flow: 69, Formatting: 63, Structure: 66, Consistency: 70, Accuracy: 72, Overall: 67 },
  { date: '2025-08-06', Grammatical: 88, ContextAwareness: 83, Coherence: 85, Cohesion: 81, Clarity: 90, Conciseness: 88, Style: 84, Tone: 86, Spelling: 90, Punctuation: 90, Vocabulary: 87, WordChoice: 89, Readability: 90, Flow: 90, Formatting: 85, Structure: 88, Consistency: 90, Accuracy: 90, Overall: 89 },
  { date: '2025-08-07', Grammatical: 75, ContextAwareness: 68, Coherence: 71, Cohesion: 66, Clarity: 78, Conciseness: 75, Style: 70, Tone: 72, Spelling: 81, Punctuation: 79, Vocabulary: 73, WordChoice: 75, Readability: 76, Flow: 77, Formatting: 71, Structure: 74, Consistency: 78, Accuracy: 80, Overall: 75 }
];

export const evaluationData = legacyEvaluationData.map((entry) => {
  const normalizedEntry = { date: entry.date };
  const useLegacyScale = usesLegacyScale(
    Object.keys(entry)
      .filter((key) => key !== 'date')
      .map((key) => entry[key]),
  );

  Object.keys(entry).forEach((key) => {
    if (key !== 'date') {
      normalizedEntry[key] = normalizeScore(entry[key], useLegacyScale);
    }
  });

  return normalizedEntry;
});

export default evaluationData;
