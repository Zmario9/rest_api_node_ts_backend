import { Request, Response } from "express";
import { check, validationResult } from "express-validator"
import Product from "../models/Product.model";

export const getAllProducts = async (req: Request, res: Response) =>{
    res.json("DESDE GET");
}

export const createProduct = async (req: Request, res: Response) =>{
    const product = new Product(req.body);
    const savedProduct = await product.save();
    console.table(savedProduct);
    res.json("PRODUCTO GUARDADO CORRECTAMENTE");
    res.json({data: savedProduct});
}

export const replaceProduct = async (req: Request, res: Response) =>{
    res.json("DESDE PUT");
}

export const updateProduct = async (req: Request, res: Response) =>{
    res.json("DESDE PATCH");
}

export const deleteProduct = async (req: Request, res: Response) =>{
    res.json("DESDE DELETE");
}
