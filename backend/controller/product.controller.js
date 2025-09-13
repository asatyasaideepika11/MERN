import mongoose from "mongoose";
import Product from "../models/product.model.js";


export const createProduct = async (req, res) => {
    const product = req.body;

    if (
        !product.name ||
        !product.price ||
        !product.image_url
    ) {
        return res.status(400).json({ success: "false",error: "All fields (name, price, imageUrl) are required." });
    }


    const newProduct = new Product(product)

    try {
        await newProduct.save();
        res.status(201).json({ success: true, message: "Product created", product: newProduct });
    } catch (error) {
        res.status(500).json({ success: false, error: "Failed to create product" });
    }
}

export const showProduct = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json({ success: true, products });
    } catch (error) {
        res.status(500).json({ success: false, error: "Failed to fetch products" });
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deletedProduct) {
            return res.status(404).json({ success: false, error: "Product not found" });
        }
        res.status(200).json({ success: true, message: "Product deleted", product: deletedProduct });
    } catch (error) {
        res.status(500).json({ success: false, error: "Failed to delete product" });
    }
}

export const updateProduct = async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedProduct) {
            return res.status(404).json({ success: false, error: "Product not found" });
        }
        res.status(200).json({ success: true, message: "Product updated", product: updatedProduct });
    } catch (error) {
        res.status(500).json({ success: false, error: "Failed to update product" });
    
    }
}

export const filterProduct = async (req, res) => {
    try {
        const { minPrice, maxPrice } = req.query;
        let filter = {};

        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        const products = await Product.find(filter);
        res.status(200).json({ success: true, products });
    } catch (error) {
        res.status(500).json({ success: false, error: "Failed to fetch products" });
    }
}