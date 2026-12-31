export const QUIZ_RULES = {
  questionsPerRound: 6,
  pointsPerCorrect: 20,
  streakBonus: 10,
};

export function createQuizSession(questions = [], rules = QUIZ_RULES) {
  const activeRules = { ...QUIZ_RULES, ...rules };
  const roundQuestions = questions.slice(0, activeRules.questionsPerRound);

  let currentIndex = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let correctCount = 0;
  const answers = [];

  function getCurrentQuestion() {
    return currentIndex < roundQuestions.length ? roundQuestions[currentIndex] : null;
  }

  function isFinished() {
    return currentIndex >= roundQuestions.length;
  }

  function submitAnswer(selectedIndex) {
    const question = getCurrentQuestion();
    if (!question || isFinished()) {
      return null;
    }

    const answerKey =
      typeof question.answerIndex === "number" ? question.answerIndex : question.correctIndex ?? question.answer;
    const isCorrect = selectedIndex === answerKey;

    let earnedPoints = 0;
    if (isCorrect) {
      streak += 1;
      correctCount += 1;
      if (streak > bestStreak) {
        bestStreak = streak;
      }
      const bonus = streak > 1 ? activeRules.streakBonus : 0;
      earnedPoints = activeRules.pointsPerCorrect + bonus;
      score += earnedPoints;
    } else {
      streak = 0;
    }

    const record = {
      index: currentIndex,
      questionId: question.id ?? currentIndex,
      selectedIndex,
      isCorrect,
      earnedPoints,
      streak,
    };

    answers.push(record);
    currentIndex += 1;
    return record;
  }

  function getSummary() {
    const total = roundQuestions.length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    return {
      score,
      correctCount,
      totalQuestions: total,
      accuracy,
      bestStreak,
      answers: [...answers],
    };
  }

  return {
    rules: activeRules,
    getCurrentQuestion,
    isFinished,
    submitAnswer,
    getSummary,
  };
}