const router = require("express").Router();
const Wallet = require("../models/Wallet");

// Get wallet
router.get("/:userId", async (req, res) => {
  const wallet = await Wallet.findOne({ userId: req.params.userId });
  res.json(wallet);
});

// Add money
router.post("/add", async (req, res) => {
  const { userId, amount } = req.body;
  const wallet = await Wallet.findOneAndUpdate(
    { userId },
    { $inc: { balance: amount } },
    { new: true, upsert: true }
  );
  res.json(wallet);
});

module.exports = router;
