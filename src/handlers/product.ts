import { Request, Response } from "express";
import { check, validationResult } from "express-validator"
import Product from "../models/Product.model";

export const getAllProducts = async (req: Request, res: Response) => {
    res.json("DESDE GET");
}

export const createProduct = async (req: Request, res: Response) => {
    await check("name").notEmpty().withMessage("El nombre del producto no puede ir vacío").run(req);
    await check("price")
        .isNumeric().withMessage("El valor no es numérico.")
        .notEmpty().withMessage("EL precio del producto no puede estar vacío.")
        .custom(value => value > 0).withMessage("El precio no puede estar vacío o valor 0")
        .run(req);

    let errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const product = await Product.create(req.body);
    res.json({ data: product });
}

export const replaceProduct = async (req: Request, res: Response) => {
    res.json("DESDE PUT");
}

export const updateProduct = async (req: Request, res: Response) => {
    res.json("DESDE PATCH");
}

export const deleteProduct = async (req: Request, res: Response) => {
    res.json("DESDE DELETE");
}
