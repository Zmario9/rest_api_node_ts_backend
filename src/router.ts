import { Router } from "express";
import { createProduct, replaceProduct, updateProduct, deleteProduct, getAllProducts } from "./handlers/product";

const router = Router();

router.get("/", getAllProducts);
router.post("/", createProduct);
router.put("/", replaceProduct);
router.patch("/", updateProduct);
router.delete("/", deleteProduct);

export default router;