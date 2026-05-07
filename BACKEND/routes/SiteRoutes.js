const SiteModel = require("../model/siteModel");

const router = require("express").Router();

router.get("/", async (req, res) => {
  const site_data = await SiteModel.find({});
  res.send(site_data);
});

router.post("/add", async (req, res) => {
  try {
    const body = req.body;
    const name = body.name;
    const address = body.address;

    const newData = new SiteModel({
      name: name,
      address: address,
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
    const result = await SiteModel.findByIdAndDelete(id);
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
    const updateData = await SiteModel.findByIdAndUpdate(id, {
      name: name,
      address: address,
    });
    const result = await updateData.save();
    return res.status(200).send(result);
  } catch (error) {
    console.log(`Error in Editing Data: ${error}`);
    return res.status(500).send(err);
  }
});

module.exports = router;
