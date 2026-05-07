const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/AuthRoutes.js");
const materialRoutes = require("./routes/MaterialRoutes.js");
const siteRoutes = require("./routes/SiteRoutes.js");
const merchantRoutes = require("./routes/MerchantRoutes.js");
const { connectDB } = require("./Database/db.js");
const app = express();
require("dotenv").config();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/", authRoutes);
app.use("/material", materialRoutes);
app.use("/site", siteRoutes);
app.use("/merchant", merchantRoutes);

app.listen(process.env.PORT, (error) => {
  if (error) {
    console.log("Error", error);
    return;
  }
  console.log("Server Running on Port 1515");
});
