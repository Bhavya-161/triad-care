const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const presetButtons = document.querySelectorAll(".preset-buttons button");

// ------------------ AUTO AI DETECTION ------------------
const urlParams = new URLSearchParams(window.location.search);
const detectedDisease = urlParams.get("disease");

function appendMessage(message, sender) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add(sender === "user" ? "user-message" : "bot-message");
  msgDiv.textContent = message;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function botReply(message) {
  appendMessage("Typing...", "bot");

  setTimeout(() => {
    const lastMsg = chatBox.lastChild;

    // 🔥 allow HTML instead of plain text
    lastMsg.innerHTML = message;

    // 🔥 ADD "MORE" BUTTON HERE
    if (message.includes("Click below")) {
      const btn = document.createElement("button");
      btn.innerText = "More";

      btn.style.marginTop = "10px";
      btn.style.padding = "6px 12px";
      btn.style.backgroundColor = "#4CAF50";
      btn.style.color = "white";
      btn.style.border = "none";
      btn.style.cursor = "pointer";
      btn.style.borderRadius = "5px";

      btn.onclick = () => {
        userInput.value = detectedDisease + " more";
        sendMessage();
      };

      lastMsg.appendChild(document.createElement("br"));
      lastMsg.appendChild(btn);
    }

  }, 800);
}

// 🔥 AUTO RESPONSE AFTER IMAGE PREDICTION
if (detectedDisease) {
  setTimeout(() => {
    appendMessage(`Detected condition: ${detectedDisease}`, "user");

    const remedies = {
      "Acne": "Apply neem paste and avoid oily food.",
      "Eczema": "Use coconut oil and aloe vera.",
      "Fungal Infection": "Keep area dry and use tea tree oil.",
      "Psoriasis": "Use aloe vera and avoid stress.",
      "Vitiligo": "Consult specialist, use Ayurvedic oils.",
      "Rosacea": "Avoid spicy food and apply soothing gels.",
      "Melanoma": "Consult doctor immediately.",
      "Normal Skin": "Maintain a healthy skincare routine."
    };

    botReply(
  `🌿 Suggested Ayurvedic Remedy: ${
    remedies[detectedDisease] || "Consult doctor for proper treatment."
  }<br><br>👉 Click below for more details`
);
  }, 1000);
}

// ------------------ MANUAL CHAT ------------------
async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  appendMessage(message, "user");
  userInput.value = "";

  try {
    const response = await fetch("http://127.0.0.1:5000/chatbot", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();
    botReply(data.reply);

  } catch {
    botReply("⚠️ Server error. Please try again.");
  }
}

// ------------------ EVENTS ------------------
sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

presetButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    userInput.value = btn.textContent;
    sendMessage();
  });
});
