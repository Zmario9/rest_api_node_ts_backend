import { body, param, checkExact } from "express-validator";
import { Request } from "express";
import Product from "../models/Product.model";

export const productValidationRules = [
    body("name").notEmpty().withMessage("El nombre del producto no puede ir vacío"),
    body("price")
        .isNumeric().withMessage("El valor no es numérico.")
        .notEmpty().withMessage("EL precio del producto no puede estar vacío.")
        .custom(value => value > 0).withMessage("El precio debe ser mayor a 0"),
    body("availability").isBoolean().withMessage("El valor de disponibilidad no puede ser no booleano.")
];

export const exactBodyFieldsRules = [
    checkExact(productValidationRules)
];


export const paramValidationRules = [
    param("id")
        .isInt()
        .withMessage("El ID debe ser sólo un número entero."),
]

export async function checkIfProductExists(req: Request) {
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) return null;
    return product;
}
