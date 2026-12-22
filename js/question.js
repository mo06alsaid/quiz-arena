// question.js - one quiz question (Lecture 6: classes)
export default class Question {
  constructor({ id, category, text, options, answer }) {
    // TODO: check the data (brief, part C1) and throw an Error if it is wrong
    // TODO: keep id, category, text, options and answer on the object
    throw new Error("TODO: Question constructor");
  }

  isCorrect(index) {
    throw new Error("TODO: isCorrect");
  }

  toJSON() {
    throw new Error("TODO: toJSON");
  }

  static fromJSON(data) {
    throw new Error("TODO: fromJSON");
  }
}
