import express from "express";
import fs from "fs";
import path from "path";

const router = express.Router();
const CONTACTS_FILE = path.join(process.cwd(), "contacts.xlsx");

// Excel writing
import XLSX from "xlsx";

// Google Sheets API
import { google } from "googleapis";
import dotenv from "dotenv";
dotenv.config();

// Path to your service account credentials JSON file
const GOOGLE_SERVICE_ACCOUNT_FILE = process.env.GOOGLE_SERVICE_ACCOUNT_FILE || "./google-credentials.json";
// Your Google Sheet ID (from the URL)
const GOOGLE_SHEET_ID = process.env.GOOGLE_SHEET_ID || "";

// Helper to authorize Google Sheets API
async function getSheetsClient() {
  const auth = new google.auth.GoogleAuth({
    keyFile: GOOGLE_SERVICE_ACCOUNT_FILE,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const authClient = await auth.getClient();
  return google.sheets({ version: "v4", auth: authClient });
}

router.post("/contact", async (req, res) => {
  try {
    const { fullName, mobile, email, message } = req.body;
    if (!fullName || !mobile || !email || !message) return res.status(400).json({ message: "All fields required" });

    let data = [];
    if (fs.existsSync(CONTACTS_FILE)) {
      const wb = XLSX.readFile(CONTACTS_FILE);
      const ws = wb.Sheets[wb.SheetNames[0]];
      data = XLSX.utils.sheet_to_json(ws);
    }
    data.push({ fullName, mobile, email, message, date: new Date().toISOString() });
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Contacts");
    XLSX.writeFile(wb, CONTACTS_FILE);
    res.json({ message: "Contact saved" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Route to save contact form data to Google Sheet
router.post("/contact/google", async (req, res) => {
  try {
    const { fullName, mobile, email, message } = req.body;
    if (!fullName || !mobile || !email || !message) return res.status(400).json({ message: "All fields required" });

    if (!GOOGLE_SHEET_ID) {
      return res.status(500).json({ message: "Google Sheet ID not configured" });
    }

    const sheets = await getSheetsClient();
    // Prepare the row to append
    const row = [fullName, mobile, email, message, new Date().toISOString()];
    // Append the row to the first sheet
    await sheets.spreadsheets.values.append({
      spreadsheetId: GOOGLE_SHEET_ID,
      range: "Sheet1!A:E", // Adjust if your sheet/tab name is different
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [row],
      },
    });
    res.json({ message: "Contact saved to Google Sheet" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
