import { Request, Response } from "express";
import { validationResult } from "express-validator"
import Product from "../models/Product.model";

export const getAllProducts = async (req: Request, res: Response) => {
    try{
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
    try{
        const { id } = req.params;
        const product = await Product.findByPk(id);
        if(!product) return res.status(404).json({error:"Producto no encontrado."});
        res.json({ data: product });
    } catch (err) {
        console.log(err);
    }
}

export const createProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.create(req.body);
        res.json({ data: product });
    } catch (err){
        console.log(err);
    }
}

export const replaceProduct = async (req: Request, res: Response) => {
    try{
        const { id } = req.params;
        const product = await Product.findByPk(id);
        if(!product) return res.status(404).json({error:"Producto no encontrado."});
        await product.update(req.body);
        await product.save();
        res.json({ data: product });
    } catch (err) {
        console.log(err);
    }
}

export const updateProduct = async (req: Request, res: Response) => {
    res.json("DESDE PATCH");
}

export const deleteProduct = async (req: Request, res: Response) => {
    res.json("DESDE DELETE");
}
