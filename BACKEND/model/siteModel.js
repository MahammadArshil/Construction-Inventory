const mongoose = require("mongoose");

const SiteSchema = mongoose.Schema({
  name: { type: String },
  address: { type: String },
});

const SiteModel = mongoose.model("siteModel", SiteSchema);

module.exports = SiteModel;
