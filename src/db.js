import mysql from "mysql2/promise"
import dotenv from "dotenv"

dotenv.config()

// Create a connection pool using mysql2/promise
export const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "jwt_auth_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

// Connect to database function
export const connectDB = async () => {
  try {
    const connection = await pool.getConnection()
    console.log("Database connected successfully")
    connection.release()
  } catch (error) {
    console.error("Database connection failed:", error.message)
    process.exit(1)
  }
}

// Query function using Promise-based API
export const query = async (sql, params) => {
  try {
    const [results] = await pool.execute(sql, params)
    return results
  } catch (error) {
    console.error("Error executing query:", error.message)
    throw error
  }
}

// Transaction helper function
export const transaction = async (callback) => {
  const connection = await pool.getConnection()

  try {
    await connection.beginTransaction()
    const result = await callback(connection)
    await connection.commit()
    return result
  } catch (error) {
    await connection.rollback()
    throw error
  } finally {
    connection.release()
  }
}

export default { connectDB, query, transaction }
