const express = require("express");
const prodController = require("../controllers/productController");

const router = express.Router();

router.post("/add-product", prodController.addProduct);
router.get("/getAllProducts", prodController.getAllProducts);
router.get("/getByID/:ID", prodController.getProdById);
router.delete("/deleteProduct/:ID", prodController.deleteProduct);
router.put("/updateProduct/:ID", prodController.updateProduct);
router.get("/filter-search/", prodController.filterProducts);

module.exports = router;