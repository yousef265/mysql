// 5. Create API endpoints to perform the following database modifications

import Router from "express";
import pool from "../config/db.js";

const router = Router();

// ● Add a Category column to the Products table.
router.post("/add-category", async (req, res) => {
    try {
        await pool.query(`
            ALTER TABLE Products
            ADD COLUMN Category VARCHAR(100)
        `);

        res.status(200).json({
            message: "Category column added successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// ● Remove the Category column.
router.delete("/remove-category", async (req, res) => {
    try {
        await pool.query(`
            ALTER TABLE Products
            DROP COLUMN Category
        `);

        res.status(200).json({
            message: "Category column removed successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// ● Change ContactNumber to VARCHAR(15).
router.patch("/contact-number", async (req, res) => {
    try {
        await pool.query(`
            ALTER TABLE Suppliers
            MODIFY COLUMN ContactNumber VARCHAR(15)
        `);

        res.status(200).json({
            message: "ContactNumber modified successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// ● Add a NOT NULL constraint to ProductName.
router.patch("/product-name", async (req, res) => {
    try {
        await pool.query(`
            ALTER TABLE Products
            MODIFY COLUMN ProductName VARCHAR(100) NOT NULL
        `);

        res.status(200).json({
            message: "ProductName modified successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

export default router;
