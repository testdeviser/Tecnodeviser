import express from "express";
import nodemailer from "nodemailer";
import mysql from "mysql2/promise";
import "dotenv/config";
import { createNewsletterHandler } from "./newsletter.js";

const app = express();

const PORT =
  process.env.PORT || 5000;

app.use(express.json());

/* =========================================
   MYSQL
========================================= */

const db = mysql.createPool({
  host:
    process.env.DB_HOST ||
    "127.0.0.1",

  port: Number(
    process.env.DB_PORT ||
      3306,
  ),

  user:
    process.env.DB_USER ||
    "root",

  password:
    process.env.DB_PASS ||
    "",

  database:
    process.env.DB_NAME ||
    "tecnodeviser",

  waitForConnections: true,

  connectionLimit: 10,

  queueLimit: 0,
});

/* Test MySQL connection */

db.getConnection()
  .then((connection) => {
    console.log(
      "MySQL connected successfully.",
    );

    connection.release();
  })
  .catch((error) => {
    console.error(
      "MySQL connection failed:",
    );

    console.error(error);
  });

/* =========================================
   NODEMAILER
========================================= */

const transporter =
  nodemailer.createTransport({
    host:
      process.env.SMTP_HOST,

    port: Number(
      process.env.SMTP_PORT ||
        465,
    ),

    secure:
      process.env
        .SMTP_SECURE ===
      "true",

    auth: {
      user:
        process.env.SMTP_USER,

      pass:
        process.env.SMTP_PASS,
    },
  });

/* =========================================
   HTML ESCAPE
========================================= */

const escapeHtml = (
  value = "",
) => {
  return String(value)
    .replaceAll(
      "&",
      "&amp;",
    )
    .replaceAll(
      "<",
      "&lt;",
    )
    .replaceAll(
      ">",
      "&gt;",
    )
    .replaceAll(
      '"',
      "&quot;",
    )
    .replaceAll(
      "'",
      "&#039;",
    );
};

const normalizeWhitespace = (value) =>
  value.replace(/\s+/g, " ").trim();

/* =========================================
   SERVICE LABELS
========================================= */

const interestLabels = {
  websites: "Websites",

  "mobile-app":
    "Mobile App",

  branding: "Branding",

  "ui-ux-design":
    "UI/UX Design",

  "ai-solutions":
    "AI Solutions",

  marketing: "Marketing",
};

/* =========================================
   HOME
========================================= */

app.get("/", (_req, res) => {
  res.send(
    "TechnoDeviser contact server is running.",
  );
});

/* =========================================
   CONTACT API CHECK
========================================= */

app.get(
  "/api/contact",
  (_req, res) => {
    res.json({
      success: true,

      message:
        "Contact API is active. Use POST to submit.",
    });
  },
);

/* Newsletter subscriptions */
app.post("/api/newsletter", createNewsletterHandler(db));

/* =========================================
   POST CONTACT
========================================= */

app.post(
  "/api/contact",
  async (req, res) => {
    try {
      const {
        interests,
        name,
        email,
        phone,
        message,
      } = req.body;

      /* ============================
         CLEAN INTERESTS
      ============================ */

      if (
        !Array.isArray(
          interests,
        ) ||
        interests.length === 0
      ) {
        return res
          .status(400)
          .json({
            success: false,

            message:
              "Please select at least one service.",
          });
      }

      const cleanInterests = [
        ...new Set(
          interests
            .filter(
              (interest) =>
                typeof interest ===
                "string",
            )
            .map((interest) =>
              interest.trim(),
            )
            .filter(Boolean),
        ),
      ];

      if (
        cleanInterests.length ===
        0
      ) {
        return res
          .status(400)
          .json({
            success: false,

            message:
              "Please select at least one service.",
          });
      }

      /* ============================
         CLEAN OTHER FIELDS
      ============================ */

      const cleanName =
        typeof name === "string"
          ? normalizeWhitespace(name)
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
          ? normalizeWhitespace(message)
          : "";

      /* ============================
         REQUIRED VALIDATION
      ============================ */

      if (
        !cleanName ||
        !cleanEmail ||
        !cleanPhone ||
        !cleanMessage
      ) {
        return res
          .status(400)
          .json({
            success: false,

            message:
              "Name, email, phone and message are required.",
          });
      }

      /* ============================
         EMAIL VALIDATION
      ============================ */

      const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (
        !emailRegex.test(
          cleanEmail,
        )
      ) {
        return res
          .status(400)
          .json({
            success: false,

            message:
              "Please enter a valid email address.",
          });
      }

      /* ============================
         PHONE VALIDATION
      ============================ */

      const phoneRegex =
        /^[0-9+\-\s()]{7,15}$/;

      if (
        !phoneRegex.test(
          cleanPhone,
        )
      ) {
        return res
          .status(400)
          .json({
            success: false,

            message:
              "Please enter a valid phone number.",
          });
      }

      /* ============================
         MESSAGE VALIDATION
      ============================ */

      if (
        cleanMessage.length <
        10
      ) {
        return res
          .status(400)
          .json({
            success: false,

            message:
              "Message must contain at least 10 characters.",
          });
      }

      /* ============================
         INTERESTS JSON
      ============================ */

      const interestsJson =
        JSON.stringify(
          cleanInterests,
        );

      /*
       Example:

       [
         "websites",
         "ai-solutions",
         "Other: SEO Services"
       ]
      */

      /* ============================
         SAVE MYSQL
      ============================ */

      const [dbResult] =
        await db.execute(
          `
            INSERT INTO contact_submissions
            (
              interests,
              name,
              email,
              phone,
              message
            )
            VALUES (?, ?, ?, ?, ?)
          `,
          [
            interestsJson,
            cleanName,
            cleanEmail,
            cleanPhone,
            cleanMessage,
          ],
        );

      /* ============================
         EMAIL INTEREST LABELS
      ============================ */

      const selectedServices =
        cleanInterests.map(
          (interest) => {
            /*
             Standard options will use
             nice labels.

             "Other: custom text"
             stays unchanged.
            */

            return (
              interestLabels[
                interest
              ] || interest
            );
          },
        );

      const servicesHtml =
        selectedServices
          .map(
            (service) =>
              `<li>${escapeHtml(
                service,
              )}</li>`,
          )
          .join("");

      /* ============================
         SEND EMAIL
      ============================ */

      try {
        await transporter.sendMail(
          {
            from: `"TechnoDeviser Website" <${process.env.SMTP_USER}>`,

            to:
              process.env
                .MAIL_TO,

            replyTo:
              cleanEmail,

            subject: `New website inquiry from ${cleanName}`,

            html: `
              <div
                style="
                  font-family: Arial, sans-serif;
                  max-width: 650px;
                  margin: auto;
                  padding: 25px;
                  color: #222;
                "
              >

                <h2
                  style="
                    color: #217eb9;
                    margin-bottom: 20px;
                  "
                >
                  New Contact Form Submission
                </h2>

                <p>
                  <strong>
                    Interested In:
                  </strong>
                </p>

                <ul>
                  ${servicesHtml}
                </ul>

                <hr
                  style="
                    border: 0;
                    border-top: 1px solid #ddd;
                    margin: 20px 0;
                  "
                />

                <p>
                  <strong>Name:</strong>
                  ${escapeHtml(
                    cleanName,
                  )}
                </p>

                <p>
                  <strong>Email:</strong>
                  ${escapeHtml(
                    cleanEmail,
                  )}
                </p>

                <p>
                  <strong>Phone:</strong>
                  ${escapeHtml(
                    cleanPhone,
                  )}
                </p>

                <p>
                  <strong>
                    Message:
                  </strong>
                </p>

                <p
                  style="
                    white-space: pre-wrap;
                  "
                >
                  ${escapeHtml(
                    cleanMessage,
                  )}
                </p>

              </div>
            `,
          },
        );

        console.log(
          "Email sent successfully.",
        );
      } catch (mailError) {
        console.error(
          "Email sending failed:",
          mailError,
        );

        /*
         The contact is already stored
         in MySQL, so we don't delete it.
        */
      }

      /* ============================
         SUCCESS
      ============================ */

      return res
        .status(200)
        .json({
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

      return res
        .status(500)
        .json({
          success: false,

          message:
            "Something went wrong. Please try again.",
        });
    }
  },
);

/* =========================================
   GET ALL SUBMISSIONS
========================================= */

app.get(
  "/api/submissions",
  async (_req, res) => {
    try {
      const [rows] =
        await db.execute(`
          SELECT
            id,
            interests,
            name,
            email,
            phone,
            message,
            submitted_at
          FROM contact_submissions
          ORDER BY submitted_at DESC
        `);

      const formattedRows =
        rows.map((row) => {
          let interests = [];

          try {
            interests =
              JSON.parse(
                row.interests ||
                  "[]",
              );
          } catch {
            interests = [];
          }

          return {
            ...row,
            interests,
          };
        });

      return res
        .status(200)
        .json({
          success: true,

          data:
            formattedRows,
        });
    } catch (error) {
      console.error(
        "DB fetch error:",
        error,
      );

      return res
        .status(500)
        .json({
          success: false,

          message:
            "Failed to fetch submissions.",
        });
    }
  },
);

/* =========================================
   START SERVER
========================================= */

app.listen(
  PORT,
  "127.0.0.1",
  () => {
    console.log(
      `Mail server running at http://127.0.0.1:${PORT}`,
    );
  },
);
