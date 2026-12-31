// 1. Configure a MySQL connection pool using mysql2/promise, create the required database (if it does not exist), and create
// the Products, Suppliers, and Sales tables with the appropriate primary and foreign key relationships ?

import pool from "./db.js";

const initDB = async () => {
    // Create Suppliers table
    await pool.query(`
    CREATE TABLE IF NOT EXISTS Suppliers (
      SupplierID INT PRIMARY KEY AUTO_INCREMENT,
      SupplierName VARCHAR(100),
      ContactNumber VARCHAR(20)
    )
  `);

    // Create Products table
    await pool.query(`
    CREATE TABLE IF NOT EXISTS Products (
      ProductID INT PRIMARY KEY AUTO_INCREMENT,
      ProductName VARCHAR(100),
      Price DECIMAL(10, 2),
      StockQuantity INT,
      SupplierID INT,
      FOREIGN KEY (SupplierID)
        REFERENCES Suppliers(SupplierID)
    )
  `);

    // Create Sales table
    await pool.query(`
    CREATE TABLE IF NOT EXISTS Sales (
      SaleID INT PRIMARY KEY AUTO_INCREMENT,
      ProductID INT,
      QuantitySold INT,
      SaleDate DATE,
      FOREIGN KEY (ProductID)
        REFERENCES Products(ProductID)
    )
  `);

    console.log("Database tables initialized successfully");
};

export default initDB;
