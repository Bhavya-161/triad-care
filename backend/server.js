// import express from "express";
// import cors from "cors";
// import path from "path";
// import { fileURLToPath } from "url";

// // ✅ Import routes
// import uploadRoute from "./routes/upload.js";
// import chatbotRoutes from "./routes/chatbot.js";
// import doctorRoute from "./routes/doctor.js";
// import consultationRoute from "./routes/consultation.js";

// // 🧭 Fix __dirname for ES Modules
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const app = express();

// // ✅ Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // ✅ Serve static frontend (CSS, JS, assets)
// app.use(express.static(path.join(__dirname, "../frontend")));

// // ✅ API Routes (Make sure these are AFTER middleware)
// app.use("/api/upload", uploadRoute);
// app.use("/api/chatbot", chatbotRoutes);
// app.use("/api/doctor", doctorRoute);
// app.use("/api/consultation", consultationRoute);

// // ✅ Default route → open upload.html
// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "../frontend/upload.html"));
// });

// // ✅ Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () =>
//   console.log(`✅ Triad Care backend running on http://localhost:${PORT}`)
// );




import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// ✅ Import routes
import uploadRoute from "./routes/upload.js";
import chatbotRoutes from "./routes/chatbot.js";
import doctorRoute from "./routes/doctor.js";
import consultationRoute from "./routes/consultation.js";
import appointmentRoute from "./routes/appointments.js"; // ✅ NEW

// 🧭 Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Serve static frontend (CSS, JS, assets)
app.use(express.static(path.join(__dirname, "../frontend")));

// ✅ API Routes
app.use("/api/upload", uploadRoute);
app.use("/api/chatbot", chatbotRoutes);
app.use("/api/doctor", doctorRoute);
app.use("/api/consultation", consultationRoute);
app.use("/api/appointments", appointmentRoute); // ✅ NEW

// ✅ Default route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/upload.html"));
});

// ✅ Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`✅ Triad Care backend running on http://localhost:${PORT}`)
);

