const mongoose = require("mongoose");

const MaterialSchema = mongoose.Schema({
  itemGroup: { type: String },
  itemName: { type: String },
  brand: { type: String },
  subItem1: { type: String },
  subItem2: { type: String },
  size: { type: Number },
  quantity: { type: Number },
  rate: { type: Number },
});

const MaterialModel = mongoose.model("materialModel", MaterialSchema);

module.exports = MaterialModel;
