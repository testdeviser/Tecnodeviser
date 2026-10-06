export const createNewsletterHandler = (db) => async (req, res) => {
  const email = typeof req.body?.email === "string"
    ? req.body.email.trim().toLowerCase()
    : "";

  if (!email || email.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid email address.",
    });
  }

  try {
    await db.execute(
      "INSERT INTO newsletter_subscribers (email) VALUES (?)",
      [email],
    );

    return res.status(201).json({
      success: true,
      message: "Thank you for subscribing to our newsletter!",
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(200).json({
        success: true,
        message: "You are already subscribed to our newsletter.",
      });
    }

    console.error("Newsletter subscription failed:", error.code);
    return res.status(500).json({
      success: false,
      message: "Unable to subscribe right now. Please try again later.",
    });
  }
};
