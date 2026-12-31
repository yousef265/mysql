// 3. Create REST API endpoints to perform CRUD operations for the Suppliers table?

import Router from "express";
import pool from "../config/db.js";

const router = Router();

// ● Create a supplier.
router.post("/", async (req, res) => {
    try {
        const { SupplierName, ContactNumber } = req.body;

        const [result] = await pool.execute(
            `INSERT INTO Suppliers
             (SupplierName, ContactNumber)
             VALUES (?, ?)`,
            [SupplierName, ContactNumber],
        );

        res.status(201).json({
            message: "Supplier created successfully",
            SupplierID: result.insertId,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ● Retrieve all suppliers.
router.get("/", async (req, res) => {
    try {
        const [suppliers] = await pool.execute("SELECT * FROM Suppliers");

        res.status(200).json({
            message: "Suppliers retrieved successfully",
            count: suppliers.length,
            suppliers,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ● Retrieve a specific supplier.
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [suppliers] = await pool.execute("SELECT * FROM Suppliers WHERE supplierID = ?", [id]);

        if (!suppliers.length) {
            return res.status(404).json({
                message: "supplier not found",
            });
        }

        res.status(200).json({
            message: "Supplier retrieved successfully",
            supplier: suppliers[0],
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// ● Update supplier information.
router.patch("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const allowedFields = ["SupplierName", "ContactNumber"];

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
            `UPDATE Suppliers
             SET ${updates.join(", ")}
             WHERE SupplierID = ?`,
            values,
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Supplier not found",
            });
        }

        res.status(200).json({
            message: "Supplier updated successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// ● Delete a supplier.
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await pool.execute("DELETE FROM Suppliers WHERE SupplierID = ?", [id]);

        if (!result.affectedRows) {
            return res.status(404).json({
                message: "Supplier not found",
            });
        }

        res.status(200).json({
            message: "Supplier deleted successfully",
        });
    } catch (error) {
        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return res.status(409).json({
                message: "Cannot delete supplier associated with products",
            });
        }

        res.status(500).json({
            message: error.message,
        });
    }
});

export default router;
