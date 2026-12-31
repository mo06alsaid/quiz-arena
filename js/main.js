import { QUIZ_CONFIG } from "./config.js";
import { loadQuestions, pickRoundQuestions } from "./api.js";
import { createQuizSession } from "./quiz.js";
import { buildRoundStats } from "./stats.js";

const state = {
  questions: [],
  session: null,
};

function getElements() {
  return {
    startBtn: document.getElementById("start-btn"),
    statusEl: document.getElementById("status-message"),
    questionEl: document.getElementById("question-text"),
    optionsEl: document.getElementById("options-list"),
    summaryEl: document.getElementById("round-summary"),
  };
}

function renderSummary(elements, session) {
  const stats = buildRoundStats(session.getSummary());
  if (elements.summaryEl) {
    elements.summaryEl.textContent =
      `Score: ${stats.score} | Correct: ${stats.correctCount}/${stats.totalQuestions} | ` +
      `Accuracy: ${stats.accuracy}% | Best Streak: ${stats.bestStreak}`;
  }
}

function renderQuestion(elements, session) {
  const question = session.getCurrentQuestion();
  if (!question || session.isFinished()) {
    if (elements.questionEl) {
      elements.questionEl.textContent = "Round finished.";
    }
    if (elements.optionsEl) {
      elements.optionsEl.innerHTML = "";
    }
    renderSummary(elements, session);
    return;
  }

  if (elements.questionEl) {
    elements.questionEl.textContent =
      question.prompt ?? question.question ?? question.text ?? "";
  }

  if (elements.optionsEl) {
    elements.optionsEl.innerHTML = "";
    const choices = Array.isArray(question.choices) ? question.choices : question.options ?? [];

    choices.forEach((choice, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = choice;
      btn.addEventListener("click", () => {
        session.submitAnswer(index);
        renderQuestion(elements, session);
      });
      elements.optionsEl.appendChild(btn);
    });
  }
}

async function startRound() {
  const elements = getElements();
  if (elements.statusEl) {
    elements.statusEl.textContent = "Loading questions...";
  }

  try {
    if (state.questions.length === 0) {
      state.questions = await loadQuestions("./data/questions.json");
    }

    const roundCount = QUIZ_CONFIG?.questionsPerRound ?? 6;
    const roundQuestions = pickRoundQuestions(state.questions, roundCount);
    state.session = createQuizSession(roundQuestions, QUIZ_CONFIG);

    if (elements.summaryEl) {
      elements.summaryEl.textContent = "";
    }
    if (elements.statusEl) {
      elements.statusEl.textContent = "Round started.";
    }

    renderQuestion(elements, state.session);
  } catch (error) {
    if (elements.statusEl) {
      elements.statusEl.textContent = error.message || "Failed to start round.";
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const elements = getElements();
  elements.startBtn?.addEventListener("click", startRound);
});