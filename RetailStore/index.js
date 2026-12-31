import express from "express";
import pool from "./config/db.js";
import initDB from "./config/initDB.js";
import productsRouter from "./routes/products.routes.js";
import suppliersRouter from "./routes/suppliers.routes.js";
import salesRouter from "./routes/sales.routes.js";
import schemaRouter from "./schema/schema.routes.js";
import reportsRouter from "./reports/reports.routes.js";
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/products", productsRouter);
app.use("/suppliers", suppliersRouter);
app.use("/sales", salesRouter);
app.use("/schema", schemaRouter);
app.use("/reports", reportsRouter);

const startServer = async () => {
    try {
        await pool.query("SELECT 1");
        console.log("MySQL connected successfully");
        await initDB();

        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};

startServer();
