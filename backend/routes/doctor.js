import express from "express";
const router = express.Router();

// Dummy doctor list (later you can store this in MongoDB)
const doctors = [
  {
    id: 1,
    name: "Dr. Aarav Sharma",
    expertise: "Skin & Hair Care",
    experience: 8,
    charge: 0,
    status: "Free",
    image: "/assets/doctors/aarav.png"
  },
  {
    id: 2,
    name: "Dr. Meera Joshi",
    expertise: "Digestive Health",
    experience: 10,
    charge: 100,
    status: "Paid",
    image: "/assets/doctors/meera.png"
  },
  {
    id: 3,
    name: "Dr. Rohan Verma",
    expertise: "Stress & Sleep",
    experience: 6,
    charge: 100,
    status: "Paid",
    image: "/assets/doctors/rohan.png"
  },
  {
    id: 4,
    name: "Dr. Priya Nair",
    expertise: "Women’s Health",
    experience: 12,
    charge: 0,
    status: "Free",
    image: "/assets/doctors/priya.png"
  },
  {
    id: 5,
    name: "Dr. Karan Singh",
    expertise: "Joint & Bone Health",
    experience: 9,
    charge: 100,
    status: "Paid",
    image: "/assets/doctors/karan.png"
  }
];

// GET all doctors
router.get("/", (req, res) => {
  res.json(doctors);
});

export default router;
