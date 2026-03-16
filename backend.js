import mysql, { createPool } from 'mysql2'
import dotenv from 'dotenv'
dotenv.config()

const pool= mysql.createPool({
    host: process.env.MYSQL_HOST,
    password: process.env.MYSQL_PASSWORD,
    user: process.env.MYSQL_USER,
    database: process.env.MYSQL_DATABASE
}).promise()

export async function getlibs(){
    const [rows] = await pool.query("SELECT * FROM notes")
    return rows
}

export async function getlib(id){
    const [rows] = await pool.query(`SELECT * FROM notes
        WHERE id = ?`,[id])
    return rows
}

export async function createlib(title , content){
   const result= await pool.query(`
      INSERT INTO notes (title , content)
        value(?,?)
        `,[title , content])
        const id = result.insertId
        return getlib(id)
}

export async function deletelib() {
    const result= await pool.query("DELETE FROM notes WHERE id > 5")
    return result
    
}

export async function droplib() {
    const result= await pool.query("drop table notes")
    return result
    
}





const result= await getlib()
console.log(result);
