// 2. Create REST API endpoints to perform CRUD operations for the Products table?

import Router from "express";
import pool from "../config/db.js";

const router = Router();

// ● Create a product
router.post("/", async (req, res) => {
    try {
        const { ProductName, Price, StockQuantity, SupplierID } = req.body;

        const [result] = await pool.execute(
            `INSERT INTO Products
             (ProductName, Price, StockQuantity, SupplierID)
             VALUES (?, ?, ?, ?)`,
            [ProductName, Price, StockQuantity, SupplierID],
        );

        res.status(201).json({
            message: "Product created successfully",
            ProductID: result.insertId,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ● Retrieve all products.
router.get("/", async (req, res) => {
    try {
        const [products] = await pool.execute("SELECT * FROM Products");

        res.status(200).json({
            message: "Products retrieved successfully",
            count: products.length,
            products,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ● Retrieve a product by ID.
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [products] = await pool.execute("SELECT * FROM Products WHERE ProductID = ?", [id]);

        if (!products.length) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        res.status(200).json({
            message: "Product retrieved successfully",
            product: products[0],
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// ● Update a product.
router.patch("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const allowedFields = ["ProductName", "Price", "StockQuantity", "SupplierID"];

        const updates = [];
        const values = [];

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates.push(`${field} = ?`);
                values.push(req.body[field]);
            }
        }

        if (!updates.length) {
            return res.status(400).json({
                message: "No fields to update",
            });
        }

        values.push(id);

        const [result] = await pool.execute(
            `UPDATE Products
             SET ${updates.join(", ")}
             WHERE ProductID = ?`,
            values,
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// ● Delete a product.
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await pool.execute("DELETE FROM Products WHERE ProductID = ?", [id]);

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
        });
    } catch (error) {
        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return res.status(409).json({
                message: "Cannot delete product associated with sales",
            });
        }

        res.status(500).json({
            message: error.message,
        });
    }
});

// 7. Create an API endpoint to update the price of 'Bread' to 25.00
router.patch("/name/:name", async (req, res) => {
    try {
        const { name } = req.params;
        const allowedFields = ["ProductName", "Price", "StockQuantity", "SupplierID"];

        const updates = [];
        const values = [];

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates.push(`${field} = ?`);
                values.push(req.body[field]);
            }
        }

        if (!updates.length) {
            return res.status(400).json({
                message: "No fields to update",
            });
        }

        values.push(name);

        const [result] = await pool.execute(
            `UPDATE Products
             SET ${updates.join(", ")}
             WHERE ProductName = ?`,
            values,
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// 8. Create an API endpoint to delete the product 'Eggs'
router.delete("/name/:name", async (req, res) => {
    try {
        const { name } = req.params;

        const [result] = await pool.execute("DELETE FROM Products WHERE ProductName = ?", [name]);

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
        });
    } catch (error) {
        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return res.status(409).json({
                message: "Cannot delete product associated with sales",
            });
        }

        res.status(500).json({
            message: error.message,
        });
    }
});

export default router;
