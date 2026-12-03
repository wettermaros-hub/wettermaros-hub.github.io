const quizForm = document.querySelector("#quiz-form");
const quizResult = document.querySelector("#quiz-result");

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const questions = [...quizForm.querySelectorAll(".question")];
  const unanswered = questions.filter((question) => !question.querySelector("input:checked"));

  if (unanswered.length > 0) {
    quizResult.textContent = `Ještě odpověz na ${unanswered.length} ${unanswered.length === 1 ? "otázku" : unanswered.length < 5 ? "otázky" : "otázek"}.`;
    unanswered[0].querySelector("input").focus();
    return;
  }

  let score = 0;
  questions.forEach((question) => {
    const correct = question.querySelector("input:checked").value === question.dataset.answer;
    question.classList.toggle("is-correct", correct);
    question.classList.toggle("is-incorrect", !correct);
    if (correct) score += 1;
  });

  const message = score === questions.length
    ? "Skvěle! Máš všech 5 odpovědí správně."
    : `Máš ${score} z ${questions.length} správně. Projdi si označené otázky a zkus to znovu.`;
  quizResult.textContent = message;
});

quizForm.addEventListener("reset", () => {
  quizResult.textContent = "";
  quizForm.querySelectorAll(".question").forEach((question) => {
    question.classList.remove("is-correct", "is-incorrect");
  });
});
