const mongoose = require("mongoose");

const MerchantSchema = mongoose.Schema({
  name: { type: String },
  address: { type: String },
  GST_Number: { type: String },
});

const MerchantModel = mongoose.model("merchantModel", MerchantSchema);

module.exports = MerchantModel;
