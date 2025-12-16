const express = require("express");
const router = express.Router();

// OTP = 777777 is the only valid one
router.post("/otp", (req, res) => {
  const { otp } = req.body;

  if (!otp) {
    return res.status(400).json({ success: false, message: "OTP is required" });
  }

  if (otp === "777777") {
    return res.json({ success: true, message: "OTP Verified Successfully!" });
  }

  return res.status(400).json({ success: false, message: "Invalid OTP" });
});

module.exports = router;
