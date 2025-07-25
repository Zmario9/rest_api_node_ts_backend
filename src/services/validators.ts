import { body, param, checkExact } from "express-validator";

export const productValidationRules = [
    body("name").notEmpty().withMessage("El nombre del producto no puede ir vacío"),
    body("price")
        .isNumeric().withMessage("El valor no es numérico.")
        .notEmpty().withMessage("EL precio del producto no puede estar vacío.")
        .custom(value => value > 0).withMessage("El precio no puede estar vacío o valor 0")
];

export const exactBodyFieldsRules = [
    checkExact(productValidationRules,{
        message: "Campos no válidos encontrados."
    })
];


export const paramValidationRules = [
    param("id")
        .isInt()
        .withMessage("El ID debe ser sólo un número entero."),
]

