import express from "express";
import multer from "multer";
import { exec } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const router = express.Router();

// For ES modules:
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Store uploads in /uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../../uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Handle upload
router.post("/", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const filePath = path.join(__dirname, "../../uploads", req.file.filename);

  // ✅ Call Python AI model
  exec(`python ./ai_model/predict.py "${filePath}"`, (error, stdout, stderr) => {
    if (error) {
      console.error("AI Error:", error.message);
      return res.status(500).json({ error: "AI processing failed" });
    }

    const prediction = stdout.trim();
    res.json({
      file: req.file.filename,
      prediction: prediction || "Unknown",
    });
  });
});

export default router;
