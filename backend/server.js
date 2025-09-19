import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import fs from "fs";
import XLSX from "xlsx";

import authRoutes from "./src/routes/auth.js";
import bookRoutes from "./src/routes/books.js";
import loanRoutes from "./src/routes/loans.js";
import userRoutes from "./src/routes/users.js";
import reviewRoutes from "./src/routes/reviews.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_URL || true, credentials: true }));
app.use(morgan("dev"));

// Environment variables
const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mern_library";

// ======================
// MongoDB Connection
// ======================
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) =>
    console.error("❌ MongoDB connection error:", err.message)
  );

// ======================
// Health Check Route
// ======================
app.get("/", (_req, res) => {
  res.json({ status: "ok", service: "Library Management API" });
});

// ======================
// Contact Form Route (Excel Storage)
// ======================
const filePath = "contacts.xlsx";

app.post("/api/contact", (req, res) => {
  const newContact = req.body;
  let workbook, worksheet;

  try {
    if (fs.existsSync(filePath)) {
      // Read existing Excel file
      workbook = XLSX.readFile(filePath);
      worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(worksheet);

      // Add new contact
      data.push(newContact);

      // Write back to sheet
      worksheet = XLSX.utils.json_to_sheet(data);
      workbook.Sheets[workbook.SheetNames[0]] = worksheet;
    } else {
      // Create new Excel file
      workbook = XLSX.utils.book_new();
      worksheet = XLSX.utils.json_to_sheet([newContact]);
      XLSX.utils.book_append_sheet(workbook, worksheet, "Contacts");
    }

    XLSX.writeFile(workbook, filePath);
    res.json({ message: "✅ Contact saved to Excel!" });
  } catch (error) {
    console.error("Error writing to Excel:", error);
    res.status(500).json({ message: "❌ Failed to save contact" });
  }
});

// ======================
// API Routes
// ======================
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/loans", loanRoutes);
app.use("/api/users", userRoutes);
app.use("/api/reviews", reviewRoutes);

// ======================
// Error Handling Middleware
// ======================
app.use((err, _req, res, _next) => {
  console.error(err);
  res
    .status(err.status || 500)
    .json({ message: err.message || "Server error" });
});

// ======================
// Start Server
// ======================
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
