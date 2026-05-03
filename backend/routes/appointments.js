import express from "express";

const router = express.Router();

/* ========================
   TEMP STORAGE (NO DB NEEDED)
======================== */
let appointments = [];

/* ========================
   CREATE APPOINTMENT
======================== */
router.post("/create", (req, res) => {

  const { name, email, doctor, date, time, paid } = req.body;

  const appointment = {
    id: Date.now().toString(),
    name,
    email,
    doctor,
    date,
    time,
    paid,
    status: "pending"
  };

  appointments.push(appointment);

  console.log("📩 New Appointment:", appointment);

  res.json({ success: true, appointment });
});


/* ========================
   APPROVE APPOINTMENT
======================== */
router.post("/approve", (req, res) => {

  const { id } = req.body;

  const appt = appointments.find(a => a.id == id);

  if (!appt) {
    return res.json({ success: false, message: "Appointment not found" });
  }

  appt.status = "approved";

  console.log("✅ Approved:", appt);

  res.json({ success: true, appointment: appt });
});


/* ========================
   GET APPOINTMENT
======================== */
router.get("/:id", (req, res) => {

  const appt = appointments.find(a => a.id == req.params.id);

  if (!appt) {
    return res.json({ success: false, message: "Not found" });
  }

  res.json({ success: true, appointment: appt });
});

export default router;