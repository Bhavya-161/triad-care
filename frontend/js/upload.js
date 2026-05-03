document.getElementById("uploadBtn").addEventListener("click", async () => {
  const fileInput = document.getElementById("fileInput");
  const resultBox = document.getElementById("resultBox");
  const predictionEl = document.getElementById("prediction");

  const file = fileInput.files[0];
  if (!file) {
    alert("Please select a file first!");
    return;
  }

  const formData = new FormData();
  formData.append("file", file);

  resultBox.style.display = "block";
  predictionEl.textContent = "⏳ Uploading and analyzing...";

  try {
    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    console.log("FRONTEND DATA:", data); // 🔥 IMPORTANT DEBUG

    if (data.prediction) {

      // 🔥 SHOW BOTH prediction + confidence
      predictionEl.textContent =
        `Detected: ${data.prediction} (${data.confidence || 0}%)`;

      resultBox.style.backgroundColor = "#d9fdd3";

      setTimeout(() => {
        window.location.href =
          `chatbot.html?disease=${encodeURIComponent(data.prediction)}`;
      }, 1500);

    } else {
      predictionEl.textContent = "⚠️ Failed to get prediction.";
    }

  } catch (err) {
    console.error(err);
    predictionEl.textContent = "❌ Error uploading file.";
  }
});