import { Request, Response } from "express";
import Product from "../models/Product.model";
import { checkIfProductExists } from "../services/validators";

export const getAllProducts = async (req: Request, res: Response) => {
    const products = await Product.findAll({
        order: [
            ["id", "DESC"]
        ],
        attributes: { exclude: ["createdAt", "updatedAt", "availability"] }
    });
    res.json({ data: products });
}

export const getProductById = async (req: Request, res: Response) => {
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ error: "Producto no encontrado." });
    res.json({ data: product });
}

export const createProduct = async (req: Request, res: Response) => {
    const { name, id } = req.body;
    const productNameExist = await Product.findOne({ where: { name: name } });
    if (productNameExist) return res.status(409).json({ error: "Ya existe un producto con este nombre." });
    const newProduct = await Product.create(req.body);
    res.status(201).json({ data: newProduct });
}

export const replaceProduct = async (req: Request, res: Response) => {
    const productToReplace = await checkIfProductExists(req);
    if (!productToReplace) return res.status(404).json({ error: "Producto no encontrado." });
    await productToReplace.update(req.body);
    await productToReplace.save();
    res.json({ data: productToReplace });
}

export const updateAvailability = async (req: Request, res: Response) => {
    const productToPatch = await checkIfProductExists(req);
    if (!productToPatch) return res.status(404).json({ error: "Producto no encontrado." });
    productToPatch.availability = !productToPatch.dataValues.availability;
    await productToPatch.save();
    res.json({ data: productToPatch });
}

export const deleteProduct = async (req: Request, res: Response) => {
    const productToDelete = await checkIfProductExists(req);
    if (!productToDelete) return res.status(404).json({ error: "Producto no encontrado." });
    await productToDelete.destroy();
    res.json({ data: "Producto eliminado correctamente" });
}

