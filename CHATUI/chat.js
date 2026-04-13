const messages = document.getElementById("messages");
const input = document.getElementById("input");
const typing = document.getElementById("typing");

function addMessage(text, type) {
  const row = document.createElement("div");
  row.className = `message-row ${type}`;

  const msg = document.createElement("div");
  msg.className = "message";
  msg.innerText = text;

  row.appendChild(msg);
  messages.appendChild(row);

  messages.scrollTop = messages.scrollHeight;
}

function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  typing.classList.remove("hidden");

  setTimeout(() => {
    typing.classList.add("hidden");
    addMessage("This is a smart AI response 🚀", "ai");
  }, 1200);
}

/* Enter key support */
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});
function quickSend(text) {
  input.value = text;
  sendMessage();
}



