import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProductById,
  deleteProductById,
} from "../Controllers/productController.js";

const router = express.Router();
router.post("/createProduct", createProduct);
router.get("/getAllProduct", getAllProducts);
router.get("/getProductById/:id", getProductById);
router.patch("/updateProductById/:id", updateProductById);
router.delete("/deleteProductById/:id", deleteProductById);

export default router;
