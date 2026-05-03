import express from "express";
const router = express.Router();

router.post("/", (req, res) => {
  const { message } = req.body;
  let reply = "";

  const responses = {
    cold: "Drink tulsi and ginger tea twice a day. Avoid cold drinks.",
    fever: "Take giloy and tulsi decoction. Rest well and stay hydrated.",
    cough: "Consume turmeric milk (haldi doodh) and honey with warm water twice daily.",
    headache: "Apply peppermint oil on your temples and avoid screen exposure.",
    stress: "Practice deep breathing and try Ashwagandha tea for relaxation.",
    skin: "Use aloe vera gel and turmeric paste for glowing, healthy skin.",
  };

  const key = message.toLowerCase();
  reply = responses[key] || "I'm not sure about that. Try consulting our Ayurvedic doctor for personalized advice.";

  res.json({ reply });
});

export default router;
