
let userAnswers = [];
let aiPlayer = "Kylian Mbappé"; // Placeholder
let candidates = ["Kylian Mbappé", "Erling Haaland", "Harry Kane", "Vinícius Júnior", "Jude Bellingham"];

function submitInput() {
  const input = document.getElementById("input-bar").value;
  if (!input) return;

  log(`You: ${input}`);
  document.getElementById("input-bar").value = "";

  // Simulate AI response
  let aiResponse = "Yes";
  if (input.toLowerCase().includes("guess")) {
    const guess = input.split("guess")[1].trim();
    if (guess.toLowerCase() === aiPlayer.toLowerCase()) {
      aiResponse = `🎉 Correct! AI's player was ${aiPlayer}.`;
    } else {
      aiResponse = `❌ No, my player is not ${guess}.`;
    }
  } else {
    aiResponse = Math.random() > 0.5 ? "Yes" : "No";
  }
  log(`AI: ${aiResponse}`);

  // AI asks a question
  const aiQuestion = generateAIQuestion();
  log(`AI asks: ${aiQuestion}`);
}

function generateAIQuestion() {
  const questions = [
    "Is your player a forward?",
    "Does your player play in the Premier League?",
    "Is your player older than 30?",
    "Is your player from Spain?"
  ];
  return questions[Math.floor(Math.random() * questions.length)];
}

function log(message) {
  const logList = document.getElementById("log-list");
  const item = document.createElement("li");
  item.textContent = message;
  logList.appendChild(item);
}
