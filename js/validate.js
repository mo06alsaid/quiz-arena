export function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

export function validateQuestion(question) {
  if (!question || typeof question !== "object") {
    return { valid: false, error: "Question must be an object." };
  }

  if (!isNonEmptyString(question.prompt)) {
    return { valid: false, error: "Question prompt is required." };
  }

  if (!Array.isArray(question.options) || question.options.length < 2) {
    return { valid: false, error: "At least two options are required." };
  }

  const hasEmptyOption = question.options.some((opt) => !isNonEmptyString(opt));
  if (hasEmptyOption) {
    return { valid: false, error: "Options cannot be empty." };
  }

  const answerIndex = question.answerIndex;
  const isValidIndex =
    Number.isInteger(answerIndex) &&
    answerIndex >= 0 &&
    answerIndex < question.options.length;

  if (!isValidIndex) {
    return { valid: false, error: "Invalid answer index." };
  }

  return { valid: true, error: null };
}

export function validateAnswerInput(answerIndex, optionsLength) {
  return (
    Number.isInteger(answerIndex) &&
    answerIndex >= 0 &&
    answerIndex < optionsLength
  );
}