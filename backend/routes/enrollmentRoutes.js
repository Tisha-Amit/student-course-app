const express = require("express");
const router = express.Router();
const Enrollment = require("../models/Enrollment");

// ENROLL
router.post("/", async (req, res) => {
  const { studentId, courseId } = req.body;

  const existing = await Enrollment.findOne({ studentId, courseId });

  if (existing) {
    return res.status(400).json({ error: "Already enrolled" });
  }

  const enroll = new Enrollment({ studentId, courseId });
  await enroll.save();

  res.json({ message: "Enrolled successfully" });
});

module.exports = router;