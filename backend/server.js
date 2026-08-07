import express from "express";
import nodemailer from "nodemailer";
import mysql from "mysql2/promise";
import "dotenv/config";

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());

/* =========================================================
   MYSQL CONNECTION
========================================================= */

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "tecnodeviser",

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

/* Test database connection */

db.getConnection()
  .then((conn) => {
    console.log("MySQL connected successfully.");
    conn.release();
  })
  .catch((err) => {
    console.error(
      "MySQL connection failed:",
      err.message,
    );
  });

/* =========================================================
   NODEMAILER
========================================================= */

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 465),

  secure:
    process.env.SMTP_SECURE === "true",

  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/* =========================================================
   HELPERS
========================================================= */

const escapeHtml = (value = "") => {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
};

/*
  Convert frontend values into nice labels
*/

const interestLabels = {
  websites: "Websites",
  "mobile-app": "Mobile App",
  branding: "Branding",
  "ui-ux-design": "UI/UX Design",
  "ai-solutions": "AI Solutions",
  marketing: "Marketing",
  other: "Other",
};

/* =========================================================
   BASIC ROUTES
========================================================= */

app.get("/", (_req, res) => {
  res.send(
    "TechnoDeviser contact mail server is running.",
  );
});

app.get("/api/contact", (_req, res) => {
  res.json({
    success: true,
    message:
      "Contact API is active. Submit the form using POST.",
  });
});

/* =========================================================
   CONTACT FORM
========================================================= */

app.post("/api/contact", async (req, res) => {
  try {
    const {
      interests,
      otherInterest,
      name,
      email,
      phone,
      message,
    } = req.body;

    /* -----------------------------------------
       Validate interests
    ------------------------------------------ */

    if (
      !Array.isArray(interests) ||
      interests.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please select at least one service.",
      });
    }

    /*
      Remove invalid/empty values and duplicates.
    */

    const cleanInterests = [
      ...new Set(
        interests
          .filter(
            (interest) =>
              typeof interest === "string",
          )
          .map((interest) => interest.trim())
          .filter(Boolean),
      ),
    ];

    if (cleanInterests.length === 0) {
      return res.status(400).json({
        success: false,
        message:
          "Please select at least one service.",
      });
    }

    /* -----------------------------------------
       Validate Other
    ------------------------------------------ */

    const hasOther =
      cleanInterests.includes("other");

    const cleanOtherInterest =
      typeof otherInterest === "string"
        ? otherInterest.trim()
        : "";

    if (
      hasOther &&
      !cleanOtherInterest
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please specify what you're interested in.",
      });
    }

    /* -----------------------------------------
       Validate basic fields
    ------------------------------------------ */

    const cleanName =
      typeof name === "string"
        ? name.trim()
        : "";

    const cleanEmail =
      typeof email === "string"
        ? email.trim()
        : "";

    const cleanPhone =
      typeof phone === "string"
        ? phone.trim()
        : "";

    const cleanMessage =
      typeof message === "string"
        ? message.trim()
        : "";

    if (
      !cleanName ||
      !cleanEmail ||
      !cleanPhone ||
      !cleanMessage
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Name, email, phone and message are required.",
      });
    }

    /* -----------------------------------------
       Email validation
    ------------------------------------------ */

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message:
          "Please enter a valid email address.",
      });
    }

    /* -----------------------------------------
       Phone validation
    ------------------------------------------ */

    const phoneRegex =
      /^[0-9+\-\s()]{7,15}$/;

    if (!phoneRegex.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message:
          "Please enter a valid phone number.",
      });
    }

    /* -----------------------------------------
       Message validation
    ------------------------------------------ */

    if (cleanMessage.length < 10) {
      return res.status(400).json({
        success: false,
        message:
          "Message must contain at least 10 characters.",
      });
    }

    /* -----------------------------------------
       Save interests as JSON
    ------------------------------------------ */

    const interestsJson =
      JSON.stringify(cleanInterests);

    /* =====================================================
       1. SAVE TO MYSQL
    ===================================================== */

    const [dbResult] = await db.execute(
      `
        INSERT INTO contact_submissions
        (
          interests,
          other_interest,
          name,
          email,
          phone,
          message
        )
        VALUES (?, ?, ?, ?, ?, ?)
      `,
      [
        interestsJson,

        hasOther
          ? cleanOtherInterest
          : null,

        cleanName,
        cleanEmail,
        cleanPhone,
        cleanMessage,
      ],
    );

    /* -----------------------------------------
       Convert service names for email
    ------------------------------------------ */

    const selectedServices =
      cleanInterests.map(
        (interest) =>
          interestLabels[interest] ||
          interest,
      );

    const servicesHtml = selectedServices
      .map(
        (service) =>
          `<li>${escapeHtml(service)}</li>`,
      )
      .join("");

    /* =====================================================
       2. SEND EMAIL
    ===================================================== */

    try {
      await transporter.sendMail({
        from: `"TechnoDeviser Website" <${process.env.SMTP_USER}>`,

        to: process.env.MAIL_TO,

        replyTo: cleanEmail,

        subject: `New website inquiry from ${cleanName}`,

        html: `
          <div
            style="
              font-family: Arial, sans-serif;
              max-width: 650px;
              margin: auto;
              padding: 20px;
              color: #222;
            "
          >

            <h2
              style="
                margin-bottom: 20px;
                color: #217eb9;
              "
            >
              New Contact Form Submission
            </h2>

            <p>
              <strong>Interested In:</strong>
            </p>

            <ul>
              ${servicesHtml}
            </ul>

            ${
              hasOther
                ? `
                    <p>
                      <strong>
                        Other Requirement:
                      </strong>
                      ${escapeHtml(
                        cleanOtherInterest,
                      )}
                    </p>
                  `
                : ""
            }

            <hr
              style="
                border: 0;
                border-top: 1px solid #ddd;
                margin: 20px 0;
              "
            />

            <p>
              <strong>Name:</strong>
              ${escapeHtml(cleanName)}
            </p>

            <p>
              <strong>Email:</strong>
              ${escapeHtml(cleanEmail)}
            </p>

            <p>
              <strong>Phone:</strong>
              ${escapeHtml(cleanPhone)}
            </p>

            <p>
              <strong>Message:</strong>
            </p>

            <p
              style="
                white-space: pre-wrap;
              "
            >
              ${escapeHtml(cleanMessage)}
            </p>

          </div>
        `,
      });
    } catch (mailError) {
      /*
        Data is already saved in DB.

        We log email error but don't lose
        the submitted contact information.
      */

      console.error(
        "Email sending failed:",
        mailError,
      );
    }

    /* =====================================================
       SUCCESS RESPONSE
    ===================================================== */

    return res.status(200).json({
      success: true,

      message:
        "Your message has been sent successfully.",

      submissionId:
        dbResult.insertId,
    });
  } catch (error) {
    console.error(
      "Contact submission error:",
      error,
    );

    return res.status(500).json({
      success: false,

      message:
        "Something went wrong. Please try again.",
    });
  }
});

/* =========================================================
   GET ALL SUBMISSIONS
========================================================= */

app.get(
  "/api/submissions",
  async (_req, res) => {
    try {
      const [rows] = await db.execute(`
        SELECT
          id,
          interests,
          other_interest,
          name,
          email,
          phone,
          message,
          submitted_at
        FROM contact_submissions
        ORDER BY submitted_at DESC
      `);

      /*
        Convert JSON interests back into array.
      */

      const formattedRows = rows.map(
        (row) => {
          let parsedInterests = [];

          try {
            parsedInterests =
              JSON.parse(
                row.interests || "[]",
              );
          } catch {
            parsedInterests = [];
          }

          return {
            ...row,
            interests: parsedInterests,
          };
        },
      );

      return res.status(200).json({
        success: true,
        data: formattedRows,
      });
    } catch (error) {
      console.error(
        "DB fetch error:",
        error,
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to fetch submissions.",
      });
    }
  },
);

/* =========================================================
   START SERVER
========================================================= */

app.listen(
  PORT,
  "127.0.0.1",
  () => {
    console.log(
      `Mail server running at http://127.0.0.1:${PORT}`,
    );
  },
);