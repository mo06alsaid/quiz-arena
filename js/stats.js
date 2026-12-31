
export function calculateAccuracy(correctCount, totalQuestions) {
  if (
    !Number.isFinite(correctCount) ||
    !Number.isFinite(totalQuestions) ||
    totalQuestions <= 0
  ) {
    return 0;
  }

  const ratio = correctCount / totalQuestions;
  return Math.round(ratio * 100);
}

export function calculateBestStreak(answers = []) {
  if (!Array.isArray(answers)) {
    return 0;
  }

  let currentStreak = 0;
  let bestStreak = 0;

  for (const entry of answers) {
    if (entry && entry.isCorrect) {
      currentStreak += 1;
      if (currentStreak > bestStreak) {
        bestStreak = currentStreak;
      }
    } else {
      currentStreak = 0;
    }
  }

  return bestStreak;
}

export function buildRoundStats(summary = {}) {
  const totalQuestions = Math.max(0, Number(summary.totalQuestions) || 0);
  const correctCount = Math.max(0, Number(summary.correctCount) || 0);
  const answers = Array.isArray(summary.answers) ? summary.answers : [];
  const score = Number(summary.score) || 0;

  const wrongCount = Math.max(0, totalQuestions - correctCount);
  const accuracy = calculateAccuracy(correctCount, totalQuestions);
  const bestStreak =
    typeof summary.bestStreak === "number"
      ? summary.bestStreak
      : calculateBestStreak(answers);

  return {
    score,
    correctCount,
    wrongCount,
    totalQuestions,
    accuracy,
    bestStreak,
  };
}
