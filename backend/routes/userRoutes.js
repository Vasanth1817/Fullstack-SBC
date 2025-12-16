// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const User = require("../models/User");
// routes/userRoutes.js

const { updateUser } = require("../controllers/userController");




// ----------------------
// Get user profile
// ----------------------
router.get("/profile", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password"); // exclude password
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ----------------------
// Update user
// ----------------------
// router.put("/update", auth, async (req, res) => {
//   try {
//     const user = await User.findByIdAndUpdate(req.userId, req.body, { new: true }).select("-password");
//     res.json(user);
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// });
router.put("/update", auth, updateUser);

// ----------------------
// Delete user
// ----------------------
router.delete("/delete", auth, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.userId);
    res.json({ message: "User removed" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ----------------------
// Get all users
// ----------------------
router.get("/", async (req, res) => {
  try {
    const users = await User.find().select("-password"); // exclude passwords
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
