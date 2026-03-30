const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json({ message: "Registered successfully" });
  } catch (err) {
    res.status(400).json({ error: "User already exists or invalid data" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await Student.findOne({ email, password });

  if (user) {
    res.json(user);
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

module.exports = router;