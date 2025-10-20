
const aiPlayer = "Kylian Mbappé";
let userAnswers = [];
let aiQuestions = [
  "Is your player a forward?",
  "Does your player play in the Premier League?",
  "Is your player older than 30?",
  "Is your player from Spain?"
];
let aiAsked = [];
let awaitingAIResponse = false;

function askQuestion() {
  const input = document.getElementById('question-input');
  const question = input.value.trim();
  if (!question || awaitingAIResponse) return;

  log(`You asked: "${question}"`);
  input.value = "";

  // AI responds immediately
  const aiResponse = Math.random() > 0.5 ? "Yes" : "No";
  log(`AI answers: ${aiResponse}`);
  userAnswers.push({ question, answer: aiResponse });

  // AI's turn to ask
  aiTurn();
}

function aiTurn() {
  const question = aiQuestions.find(q => !aiAsked.includes(q));
  if (!question) {
    log("AI has no more questions.");
    return;
  }
  aiAsked.push(question);
  document.getElementById('ai-question-text').textContent = question;
  awaitingAIResponse = true;
}

function answerAI(response) {
  if (!awaitingAIResponse) return;
  log(`AI asked: "${document.getElementById('ai-question-text').textContent}"`);
  log(`You answered: ${response}`);
  document.getElementById('ai-question-text').textContent = "";
  awaitingAIResponse = false;
}

function log(message) {
  const logList = document.getElementById('log-list');
  const item = document.createElement('li');
  item.textContent = message;
  logList.appendChild(item);
}
