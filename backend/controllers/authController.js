// const User = require("../models/User");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// // Register
// exports.register = async (req, res) => {
//   const { name, password, email } = req.body;

//   const hashed = await bcrypt.hash(password, 10);

//   await User.create({ name, email, password: hashed });

//   res.json({ message: "User registered" });
// };

// // Login
// exports.login = async (req, res) => {
//   const { email, password } = req.body;

//   const user = await User.findOne({ email });
//   if (!user) return res.status(400).json({ message: "User not found" });

//   const check = await bcrypt.compare(password, user.password);
//   if (!check) return res.status(400).json({ message: "Invalid password" });

//   const token = jwt.sign({ id: user._id }, "SECRET123", {
//     expiresIn: "7d",
//   });

//   res.json({ token });
// };




const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register
exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({ message: "All fields are required" });

  const existingUser = await User.findOne({ email });
  if (existingUser)
    return res.status(400).json({ message: "User already exists" });

  const hashed = await bcrypt.hash(password, 10);

  await User.create({ name, email, password: hashed });

  res.json({ message: "User registered successfully" });
};

// Login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "All fields are required" });

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "User not found" });

  const check = await bcrypt.compare(password, user.password);
  if (!check) return res.status(400).json({ message: "Invalid password" });

  const token = jwt.sign({ id: user._id }, "SECRET123", { expiresIn: "7d" });

  res.json({ token, message: "Login successful" });
};
