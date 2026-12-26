import { validateQuestion } from "./validate.js";

export async function loadQuestions(url = "./data/questions.json") {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Failed to load questions (${response.status})`);
  }

  const payload = await response.json();
  const list = Array.isArray(payload) ? payload : payload?.questions;

  if (!Array.isArray(list)) {
    throw new Error("Invalid questions data format.");
  }

  return list.filter((item) => validateQuestion(item).valid);
}

export function pickRoundQuestions(questions = [], count = 6) {
  if (!Array.isArray(questions) || count <= 0) {
    return [];
  }

  const copy = [...questions];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy.slice(0, count);
}