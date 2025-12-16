const User = require("../models/User");
const bcrypt = require("bcryptjs");

// GET PROFILE (login required)
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// UPDATE USER (login required)
// exports.updateUser = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     const updateData = { name, email };

//     // If updating password → hash it again
//     if (password) {
//       updateData.password = await bcrypt.hash(password, 10);
//     }

//     const user = await User.findByIdAndUpdate(req.userId, updateData, {
//       new: true,
//     }).select("-password");

//     res.json(user);
//   } catch (error) {
//     res.status(500).json({ message: "Update failed", error });
//   }
// };

exports.updateUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;

    // Hash password only if user sends new password
    if (password && password.trim() !== "") {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const user = await User.findByIdAndUpdate(req.userId, updateData, {
      new: true,
    }).select("-password");

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Update failed", error });
  }
};

// DELETE USER (login required)
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.userId);
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed", error });
  }
};

// GET ALL USERS
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users", error });
  }
};
