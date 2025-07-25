import { Request, Response } from "express";
import Product from "../models/Product.model";
import { checkIfProductExists } from "../services/validators";

export const getAllProducts = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll({
            order: [
                ["id", "DESC"]
            ],
            attributes: { exclude: ["createdAt", "updatedAt", "availability"] }
        });
        res.json({ data: products });
    } catch (err) {
        console.log(err);
    }
}

export const getProductById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);
        if (!product) return res.status(404).json({ error: "Producto no encontrado." });
        res.json({ data: product });
    } catch (err) {
        console.log(err);
    }
}

export const createProduct = async (req: Request, res: Response) => {
    try {
        const { name, id } = req.body;
        const productNameExist = await Product.findOne({ where: { name: name } });
        if (productNameExist) return res.status(409).json({ error: "Ya existe un producto con este nombre." });
        const newProduct = await Product.create(req.body);
        res.json({ data: newProduct });
    } catch (err) {
        console.log(err);
    }
}

export const replaceProduct = async (req: Request, res: Response) => {
    try {
        // const { id } = req.params;
        // const product = await Product.findByPk(id);
        // if (!product) return res.status(404).json({ error: "Producto no encontrado." });
        const product = await checkIfProductExists(req);
        if (!product) return res.status(404).json({ error: "Producto no encontrado." });
        await product.update(req.body);
        await product.save();
        res.json({ data: product });
    } catch (err) {
        console.log(err);
    }
}

export const updateAvailability = async (req: Request, res: Response) => {
    try {
        // const { id } = req.params;
        // const product = await Product.findByPk(id);
        // if (!product) return res.status(404).json({ error: "Producto no encontrado." });
        const product = await checkIfProductExists(req);
        if (!product) return res.status(404).json({ error: "Producto no encontrado." });
        product.availability = req.body.availability;
        await product.save();
        res.json({ data: product });
    } catch (err) {
        console.log(err);
    }
}

export const deleteProduct = async (req: Request, res: Response) => {
    res.json("DESDE DELETE");
}

