// config.js - your personal settings (brief, part B)
// Work them out from YOUR student number and show the working in EXPLAIN.md.
export const STUDENT_NUMBER = "09241094";      // TODO, as a string, e.g. "2251043"
export const QUESTIONS_PER_ROUND = 6;  // TODO: 5 + (S % 4)
export const POINTS_PER_CORRECT = 20;   // TODO: [10, 15, 20][S % 3]
export const STREAK_BONUS = 10;         // TODO: 2 * ((S % 5) + 1)
export const MIN_QUESTION_LENGTH = 15;  // TODO: 10 + (S % 6)
export const ACCENT_COLOUR = "#0f766e";       // TODO: colour number S % 6 from the table

export const QUIZ_CONFIG = {
  questionsPerRound: QUESTIONS_PER_ROUND,
  pointsPerCorrect: POINTS_PER_CORRECT,
  streakBonus: STREAK_BONUS,
  minQuestionLength: MIN_QUESTION_LENGTH,
  accentColour: ACCENT_COLOUR,
};