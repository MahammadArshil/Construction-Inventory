const { default: middleware } = require("../middleware/middleware");
const MaterialModel = require("../model/materialModel");

const router = require("express").Router();

router.get("/", async (req, res) => {
  const material_data = await MaterialModel.find({});
  res.send(material_data);
});

router.post("/add", async (req, res) => {
  try {
    const body = req.body;
    const itemGroup = body.itemGroup;
    const itemName = body.itemName;
    const brand = body.brand;
    const subItem1 = body.subItem1;
    const subItem2 = body.subItem2;
    const size = body.size;
    const quantity = body.quantity;
    const rate = body.rate;

    const newData = new MaterialModel({
      itemGroup: itemGroup,
      itemName: itemName,
      brand: brand,
      subItem1: subItem1,
      subItem2: subItem2,
      size: size,
      quantity: quantity,
      rate: rate,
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
    const result = await MaterialModel.findByIdAndDelete(id);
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
    const itemGroup = body.itemGroup;
    const itemName = body.itemName;
    const brand = body.brand;
    const subItem1 = body.subItem1;
    const subItem2 = body.subItem2;
    const size = body.size;
    const quantity = body.quantity;
    const rate = body.rate;
    const updateData = await MaterialModel.findByIdAndUpdate(id, {
      itemGroup: itemGroup,
      itemName: itemName,
      brand: brand,
      subItem1: subItem1,
      subItem2: subItem2,
      size: size,
      quantity: quantity,
      rate: rate,
    });
    const result = await updateData.save();
    return res.status(200).send(result);
  } catch (error) {
    console.log(`Error in Editing Data: ${error}`);
    return res.status(500).send(err);
  }
});

module.exports = router;
