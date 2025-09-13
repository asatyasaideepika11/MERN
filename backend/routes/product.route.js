import express from "express";
import { createProduct, deleteProduct, filterProduct, showProduct, updateProduct } from "../controller/product.controller.js";

const router = express.Router();

router.post("/", createProduct);

router.get("/", showProduct);

router.delete("/:id", deleteProduct);

router.put("/:id", updateProduct);

router.get("/filter", filterProduct);

export default router;