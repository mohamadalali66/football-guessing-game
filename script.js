
const aiPlayer = "Kylian Mbappé"; // Example AI player
let userAnswers = [];
let aiQuestions = [
  "Is your player a forward?",
  "Does your player play in the Premier League?",
  "Is your player older than 30?",
  "Is your player from Spain?"
];
let aiAsked = [];

function askQuestion() {
  const question = document.getElementById("question-input").value;
  if (!question) return;

  log(`You asked: "${question}"`);
  document.getElementById("question-input").value = "";

  const aiResponse = Math.random() > 0.5 ? "Yes" : "No";
  log(`AI answers: ${aiResponse}`);
  userAnswers.push({ question, answer: aiResponse });

  aiTurn();
}

function aiTurn() {
  const question = aiQuestions.find(q => !aiAsked.includes(q));
  if (!question) {
    log("AI has no more questions.");
    return;
  }

  aiAsked.push(question);
  log(`AI asks: "${question}"`);

  const userResponse = prompt(`AI asks: "${question}" (Yes/No)`);
  if (userResponse) {
    log(`You answered: ${userResponse}`);
  }
}

function makeGuess() {
  const guess = document.getElementById("guess-input").value;
  if (!guess) return;

  log(`You guessed: ${guess}`);
  if (guess.toLowerCase() === aiPlayer.toLowerCase()) {
    log("🎉 You guessed correctly! You win!");
  } else {
    log("❌ Incorrect guess.");
  }

  document.getElementById("guess-input").value = "";
}

function log(message) {
  const logList = document.getElementById("log-list");
  const item = document.createElement("li");
  item.textContent = message;
  logList.appendChild(item);
}
