const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema({
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Restaurant",
    required: true,
    index: true
  },
  name: { type: String, required: true, trim: true },
  category: { type: String, trim: true, default: "Other" },
  price: { type: Number, required: true, min: 0 },
  isVeg: { type: Boolean, default: true },
  isAvailable: { type: Boolean, default: true },
});


const menuModel = mongoose.model("MenuItem", menuItemSchema);

menuModel.createIndexes({ restaurant : 1});

module.exports = menuModel ; 