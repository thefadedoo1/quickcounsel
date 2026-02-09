const router = require("express").Router();
const Expert = require("../models/Expert");

// Get all experts
router.get("/", async (req, res) => {
  const experts = await Expert.find({ verified: true });
  res.json(experts);
});

module.exports = router;
