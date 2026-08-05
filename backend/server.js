import express from "express";
import nodemailer from "nodemailer";
import mysql from "mysql2/promise";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// ── MySQL connection pool ─────────────────────────────────────────────────────
const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "tecnodeviser",
  waitForConnections: true,
  connectionLimit: 10,
});

// Test DB connection on startup
db.getConnection()
  .then((conn) => {
    console.log("MySQL connected successfully.");
    conn.release();
  })
  .catch((err) => {
    console.error("MySQL connection failed:", err.message);
  });

// ── Nodemailer transporter ────────────────────────────────────────────────────
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 465),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// ── Routes ────────────────────────────────────────────────────────────────────
app.get("/", (_req, res) => {
  res.send("Contact mail server is running.");
});

app.get("/api/contact", (_req, res) => {
  res.json({
    success: true,
    message: "Contact API is active. Submit the form using POST.",
  });
});

// POST /api/contact — save to DB + send email
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    // Validation
    if (!name?.trim() || !email?.trim() || !phone?.trim() || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    // 1. Save to MySQL
    await db.execute(
      "INSERT INTO contact_submissions (name, email, phone, message) VALUES (?, ?, ?, ?)",
      [name.trim(), email.trim(), phone.trim(), message.trim()]
    );

    // 2. Send email notification
    await transporter.sendMail({
      from: `"TechnoDeviser Website" <${process.env.SMTP_USER}>`,
      to: process.env.MAIL_TO,
      replyTo: email,
      subject: `New website inquiry from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    return res.status(200).json({
      success: true,
      message: "Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
});

// GET /api/submissions — view all saved submissions
app.get("/api/submissions", async (_req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT * FROM contact_submissions ORDER BY submitted_at DESC"
    );
    return res.status(200).json({ success: true, data: rows });
  } catch (error) {
    console.error("DB fetch error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch submissions." });
  }
});

// ── Start server ──────────────────────────────────────────────────────────────
app.listen(PORT, "127.0.0.1", () => {
  console.log(`Mail server running at http://127.0.0.1:${PORT}`);
});
