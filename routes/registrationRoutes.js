const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const nodemailer = require("nodemailer");
const Registration = require("../models/Registration");

// Nodemailer setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "smuqaddas763@gmail.com",          // aapka Gmail
    pass: "uxgs heyz ppuq bmsj"             // aapka App Password
  }
});

// Multer setup for uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

// Price mapping
const priceMap = {1: 100, 2: 150, 3: 200};

router.post("/", upload.single("receipt"), async (req, res) => {
  try {

    const { firstName, lastName, email, phone, reason, workshopDays } = req.body;
    const receipt = req.file ? req.file.filename : null;

    const days = parseInt(workshopDays);
    const price = priceMap[days] || 0;

    // MongoDB save
    const registration = new Registration({
      firstName,
      lastName,
      email,
      phone,
      reason,
      receipt,
      workshopDays: days,
      price,
    });
    await registration.save();

    // Email send to multiple recipients
    const recipients = [
      "smuqaddas763@gmail.com",
      "muqaddasumer61@gmail.com",
      "jak82official@gmail.com"
    ];

    await transporter.sendMail({
      from: "smuqaddas763@gmail.com",
      to: recipients,
      subject: "New Workshop Registration",
      text: `
New Registration Received:

Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone}
Workshop Days: ${days}
Price: ${price}
Reason: ${reason}
      `,
      attachments: receipt
        ? [
            {
              filename: receipt,
              path: `uploads/${receipt}`
            }
          ]
        : []
    });

    res.status(200).json({ message: "Registration successful and email sent to all recipients" });

  } catch (err) {
    res.status(500).json({ message: "Error: " + err.message });
  }
});

module.exports = router;