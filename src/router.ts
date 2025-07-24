import { Router } from "express";
import { body, param } from "express-validator";
import { createProduct, replaceProduct, updateProduct, deleteProduct, getAllProducts, getProductById } from "./handlers/product";
import { handleInputErrors } from "./middleware";

const router = Router();

router.get("/", getAllProducts);
router.get("/:id",
    param("id")
        .isInt()
        .withMessage("El ID debe ser sólo un número entero."),
    handleInputErrors,
    getProductById);
router.post("/",
    body("name").notEmpty().withMessage("El nombre del producto no puede ir vacío"),
    body("price")
        .isNumeric().withMessage("El valor no es numérico.")
        .notEmpty().withMessage("EL precio del producto no puede estar vacío.")
        .custom(value => value > 0).withMessage("El precio no puede estar vacío o valor 0"),
    handleInputErrors,
    createProduct);
router.put("/:id",
    param("id")
        .isInt()
        .withMessage("El ID debe ser sólo un número entero."),
    body("name").notEmpty().withMessage("El nombre del producto no puede ir vacío"),
    body("price")
        .isNumeric().withMessage("El valor no es numérico.")
        .notEmpty().withMessage("EL precio del producto no puede estar vacío.")
        .custom(value => value > 0).withMessage("El precio no puede estar vacío o valor 0"),
    handleInputErrors,
    replaceProduct);
router.patch("/", updateProduct);
router.delete("/", deleteProduct);

export default router;