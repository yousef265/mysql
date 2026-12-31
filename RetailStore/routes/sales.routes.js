// 4. Create REST API endpoints to manage Sales?

import Router from "express";
import pool from "../config/db.js";

const router = Router();

// ● Record a sale.
router.post("/", async (req, res) => {
    try {
        const { ProductID, QuantitySold, SaleDate } = req.body;

        const [result] = await pool.execute(
            `INSERT INTO Sales
             (ProductID, QuantitySold, SaleDate)
             VALUES (?, ?, ?)`,
            [ProductID, QuantitySold, SaleDate],
        );

        res.status(201).json({
            message: "Sale recorded successfully",
            SaleID: result.insertId,
        });
    } catch (error) {
        if (error.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(404).json({
                message: "Product not found",
            });
        }
        res.status(500).json({ message: error.message });
    }
});

// ● Retrieve all sales.
router.get("/", async (req, res) => {
    try {
        const [sales] = await pool.execute("SELECT * FROM Sales");

        res.status(200).json({
            message: "Sales retrieved successfully",
            count: sales.length,
            sales,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ● Retrieve sales for a specific product.
router.get("/product/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [sales] = await pool.execute("SELECT * FROM Sales WHERE ProductID = ?", [id]);

        res.status(200).json({
            message: "Product sales retrieved successfully",
            count: sales.length,
            sales,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

export default router;
