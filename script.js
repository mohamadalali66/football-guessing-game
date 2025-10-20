
let userAnswers = [];
let aiPlayer = "Lionel Messi"; // Placeholder for global player database

function submitInput() {
  const input = document.getElementById("input-bar").value;
  if (!input) return;

  log(`You: ${input}`);
  document.getElementById("input-bar").value = "";

  // Simulate AI response
  let aiResponse = generateAIResponse(input);
  log(`AI: ${aiResponse}`);

  // Simulate AI question
  let aiQuestion = generateAIQuestion();
  log(`AI asks: ${aiQuestion}`);
}

function generateAIResponse(input) {
  // Placeholder logic for intelligent response
  return input.toLowerCase().includes("messi") ? "Yes" : "No";
}

function generateAIQuestion() {
  // Placeholder for LLM-generated question
  return "Is your player currently playing in Europe?";
}

function log(message) {
  const logList = document.getElementById("log-list");
  const item = document.createElement("li");
  item.textContent = message;
  logList.appendChild(item);
}
