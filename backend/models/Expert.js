const mongoose = require("mongoose");

const ExpertSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  expertise: String,
  experience: Number,
  price: Number,
  rating: { type: Number, default: 4.5 },
  verified: { type: Boolean, default: false },
  document: String
});

module.exports = mongoose.model("Expert", ExpertSchema);
