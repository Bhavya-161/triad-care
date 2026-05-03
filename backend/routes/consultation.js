import express from "express";
import crypto from "crypto";

const router = express.Router();

// Dummy Zoom link generator (mock)
function generateZoomLink(doctorName) {
  const id = crypto.randomBytes(3).toString("hex");
  return `https://zoom.us/j/${id}-${doctorName.replace(/\s+/g, "").toLowerCase()}`;
}

// ✅ Handle booking
router.post("/book", async (req, res) => {
  try {
    const { name, email, symptoms, date, time, doctor } = req.body;

    if (!name || !email || !symptoms || !date || !time || !doctor) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Fetch doctor details from dummy list (can later connect to DB)
    const doctorList = [
      { name: "Dr. Aarav Sharma", charge: 0 },
      { name: "Dr. Meera Joshi", charge: 100 },
      { name: "Dr. Rohan Verma", charge: 100 },
      { name: "Dr. Priya Nair", charge: 0 },
      { name: "Dr. Karan Singh", charge: 100 }
    ];

    const selectedDoctor = doctorList.find((d) => d.name === doctor);
    if (!selectedDoctor) return res.status(404).json({ message: "Doctor not found" });

    // ✅ If doctor is free
    if (selectedDoctor.charge === 0) {
      const meetingLink = generateZoomLink(selectedDoctor.name);
      return res.status(200).json({
        message: "Booking successful",
        meetingLink,
        paymentRequired: false
      });
    }

    // ✅ If doctor is paid → require payment
    else {
      return res.status(200).json({
        message: "Payment required",
        paymentRequired: true,
        amount: selectedDoctor.charge
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// ✅ Payment confirmation (mock)
router.post("/payment", async (req, res) => {
  const { doctor, name } = req.body;
  if (!doctor || !name) return res.status(400).json({ message: "Invalid details" });

  // Mock payment success
  const meetingLink = generateZoomLink(doctor);
  res.status(200).json({
    message: "Payment successful. Booking confirmed.",
    meetingLink
  });
});

export default router;
