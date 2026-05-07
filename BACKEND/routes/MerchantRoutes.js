const MerchantModel = require("../model/merchantModel");

const router = require("express").Router();

router.get("/", async (req, res) => {
  const merchant_data = await MerchantModel.find({});
  res.send(merchant_data);
});

router.post("/add", async (req, res) => {
  try {
    const body = req.body;
    const name = body.name;
    const address = body.address;
    const GST_Number = body.gst_number;

    const newData = new MerchantModel({
      name: name,
      address: address,
      GST_Number: GST_Number,
    });

    const result = await newData.save();

    return res.status(200).send(result);
  } catch (error) {
    console.log(`Error in Adding Data: ${error}`);
    return res.status(500).send(err);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await MerchantModel.findByIdAndDelete(id);
    console.log("result:", result);
    if (!result) {
      return res.status(404).send("Data not Found.");
    }
    return res.status(200).send("Data Deleted..");
  } catch (error) {
    console.log(`Error in Deleting Data: ${error}`);
    return res.status(500).send(err);
  }
});

router.put("/edit/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const body = req.body;
    const name = body.name;
    const address = body.address;
    const GST_Number = body.gst_number;
    const updateData = await MerchantModel.findByIdAndUpdate(id, {
      name: name,
      address: address,
      GST_Number: GST_Number,
    });
    const result = await updateData.save();
    return res.status(200).send(result);
  } catch (error) {
    console.log(`Error in Editing Data: ${error}`);
    return res.status(500).send(err);
  }
});

module.exports = router;
