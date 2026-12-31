import Router from "express";
import pool from "../config/db.js";

const router = Router();

// 9. Create a reporting endpoint to retrieve the total quantity sold for each product using SQL aggregate functions.
router.get("/total-sales", async (req, res) => {
    try {
        const [products] = await pool.query(`
        SELECT
            p.ProductID,
            p.ProductName,
            COALESCE(SUM(s.QuantitySold),0) AS TotalQuantity
        FROM
            products AS p
        LEFT JOIN sales AS s ON s.ProductID = p.ProductID
        GROUP BY
            p.ProductName,
            s.ProductID
    `);

        res.status(200).json({
            message: "Total sales retrieved successfully",
            count: products.length,
            products,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// 10. Create a reporting endpoint to retrieve the product with the highest stock quantity.
router.get("/highest-stock", async (req, res) => {
    try {
        const [products] = await pool.query(`
            SELECT
                p.ProductID,
                p.ProductName,
                p.StockQuantity AS MaxQuantity
            FROM products AS p
            ORDER BY MaxQuantity DESC
            LIMIT 1
        `);

        if (!products.length) {
            return res.status(404).json({
                message: "No products found",
            });
        }

        res.status(200).json({
            message: "Highest stock product retrieved successfully",
            product: products[0],
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// 11. Create a reporting endpoint to retrieve suppliers whose names start with 'F'
router.get("/suppliers/start-with/:letter", async (req, res) => {
    try {
        const { letter } = req.params;

        if (!/^[a-zA-Z]$/.test(letter)) {
            return res.status(400).json({
                message: "Please provide a single valid letter",
            });
        }

        const [suppliers] = await pool.execute(
            `SELECT *
             FROM suppliers
             WHERE SupplierName LIKE ?`,
            [`${letter}%`],
        );

        res.status(200).json({
            message: "Suppliers retrieved successfully",
            count: suppliers.length,
            suppliers,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// 12. Create a reporting endpoint to retrieve all products that have never been sold
router.get("/unsold-products", async (req, res) => {
    try {
        const [products] = await pool.execute(`
            SELECT
                p.ProductID,
                p.ProductName
            FROM products AS p
            LEFT JOIN sales AS s
                ON p.ProductID = s.ProductID
            WHERE
                s.SaleID IS NULL
        `);

        res.status(200).json({
            message: "Unsold products retrieved successfully",
            count: products.length,
            products,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
});

// 13. Create a reporting endpoint to retrieve all sales including:
router.get("/sales-details", async (req, res) => {
    try {
        const [sales] = await pool.execute(`
            SELECT
                p.ProductID,
                p.ProductName,
                s.QuantitySold,
                s.SaleDate
            FROM
                products AS p
            JOIN sales AS s
                ON s.ProductID = p.ProductID
        `);

        res.status(200).json({
            message: "Sales details retrieved successfully",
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
