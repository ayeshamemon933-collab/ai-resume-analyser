const express = require('express');
const router = express.Router();
const multer = require('multer');
const pdfParse = require('pdf-parse');
const fs = require('fs');
const analyzeResume = require('../utils/ai');
const pool = require('../config/db');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    console.log("File received:", file.originalname);

    let text = "";

    if (file.mimetype === "application/pdf") {
      try {
        const dataBuffer = fs.readFileSync(file.path);
        const pdfData = await pdfParse(dataBuffer);
        text = pdfData.text;
      } catch (err) {
        console.log("PDF read failed");
        text = "Could not extract text from PDF.";
      }
    } else if (
      file.mimetype === "application/msword" ||
      file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      text = "DOC/DOCX uploaded. Please convert to PDF for full AI analysis.";
    } else {
      text = "Unsupported file type.";
    }

    let aiResult = "";

    try {
      aiResult = await analyzeResume(text);
    } catch (err) {
      aiResult = "AI processing failed.";
    }

    try {
      await pool.query(
        "INSERT INTO resumes (filename, analysis) VALUES ($1, $2)",
        [file.originalname, aiResult]
      );
      console.log("Data saved to DB");
    } catch (dbErr) {
      console.log("DB ERROR:", dbErr.message);
    }

    res.json({
      message: "Upload successful",
      analysis: aiResult
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;