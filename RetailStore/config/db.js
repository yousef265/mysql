import mysql from "mysql2/promise";
import "dotenv/config";

const config = {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
};

// Create database if it does not exist
const connection = await mysql.createConnection(config);
await connection.query("CREATE DATABASE IF NOT EXISTS ??", [process.env.DB_NAME]);
await connection.end();

// Create connection pool
const pool = mysql.createPool({
    ...config,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

export default pool;
