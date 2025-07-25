import { Router } from "express";
import { body } from "express-validator";
import { productValidationRules, paramValidationRules, exactBodyFieldsRules } from "./services/validators";
import { createProduct, replaceProduct, updateAvailability, deleteProduct, getAllProducts, getProductById } from "./handlers/product";
import { handleInputErrors } from "./middleware";

const router = Router();

router.get("/", getAllProducts);
router.get("/:id",
    paramValidationRules,
    handleInputErrors,
    getProductById);
router.post("/",
    productValidationRules,
    exactBodyFieldsRules,
    handleInputErrors,
    createProduct);
router.put("/:id",
    paramValidationRules,
    productValidationRules,
    exactBodyFieldsRules,
    handleInputErrors,
    replaceProduct);
router.patch("/:id", 
    paramValidationRules,
    handleInputErrors,
    updateAvailability);
router.delete("/:id", 
    paramValidationRules,
    handleInputErrors,
    deleteProduct);

export default router;