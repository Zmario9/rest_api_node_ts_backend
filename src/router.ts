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
    body("availability").isBoolean().withMessage("La disponibilidad solo puede ser un booleano"),
    handleInputErrors,
    updateAvailability);
router.delete("/", deleteProduct);

export default router;