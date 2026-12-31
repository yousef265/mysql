// 6. Create an API endpoint or initialization script to insert the following data?
import pool from "../config/db.js";

const insertInitialData = async () => {
    try {
        // a. Add a supplier with the name 'FreshFoods' and contact number '01001234567'.
        let supplierID;
        const [suppliersExisted] = await pool.execute("SELECT SupplierID FROM Suppliers WHERE SupplierName = ?", ["FreshFoods"]);

        if (suppliersExisted.length) {
            supplierID = suppliersExisted[0].SupplierID;
        } else {
            const [result] = await pool.execute(
                `INSERT INTO Suppliers (SupplierName, ContactNumber)
                 VALUES (?, ?)`,
                ["FreshFoods", "01001234567"],
            );

            supplierID = result.insertId;
        }

        // b. Insert the following three products, all provided by 'FreshFoods':
        const products = [
            ["Milk", 15.0, 50],
            ["Bread", 10.0, 30],
            ["Eggs", 20.0, 40],
        ];

        for (const [name, price, stock] of products) {
            const [existing] = await pool.execute(
                `SELECT ProductID FROM Products
                 WHERE ProductName = ? AND SupplierID = ?`,
                [name, supplierID],
            );

            if (!existing.length) {
                await pool.execute(
                    `INSERT INTO Products
                     (ProductName, Price, StockQuantity, SupplierID)
                     VALUES (?, ?, ?, ?)`,
                    [name, price, stock, supplierID],
                );
            }
        }

        // c. Add a record for the sale of 2 units of 'Milk' made on '2025-05-20'.
        const [milk] = await pool.execute(
            `SELECT ProductID FROM Products
             WHERE ProductName = ? AND SupplierID = ?`,
            ["Milk", supplierID],
        );

        if (!milk.length) {
            throw new Error("Milk product not found");
        }
        const milkId = milk[0].ProductID;

        const [sales] = await pool.execute(
            `SELECT SaleID FROM Sales
             WHERE ProductID = ?
             AND QuantitySold = ?
             AND SaleDate = ?`,
            [milkId, 2, "2025-05-20"],
        );

        if (!sales.length) {
            await pool.execute(
                `INSERT INTO Sales
                 (ProductID, QuantitySold, SaleDate)
                 VALUES (?, ?, ?)`,
                [milkId, 2, "2025-05-20"],
            );
        }

        console.log("Initial data inserted successfully");
    } catch (error) {
        console.error("Seeding failed:", error.message);
    } finally {
        await pool.end();
    }
};

insertInitialData();
