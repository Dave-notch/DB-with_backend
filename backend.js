import mysql, { createPool } from 'mysql2'
import dotenv from 'dotenv'
dotenv.config()

const pool= mysql.createPool({
    host: process.env.MYSQL_HOST,
    password: process.env.MYSQL_PASSWORD,
    user: process.env.MYSQL_USER,
    database: process.env.MYSQL_DATABASE
}).promise()

async function getlib(){
    const [rows] = await pool.query("SELECT * FROM Books")
    return rows
}

const lib= await getlib()
console.log(lib);

