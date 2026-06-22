const mysql= require('mysql2/promise')
require("dotenv").config();
const pool= mysql.createPool({
    root: process.env.DB_PASS,
    user: process.env.DB_USER,
    pass: process.env.DB_HOST,
    name: process.env.DB_NAME,


  
})
pool.getConnection()
.then(conn => {
    console.log('db is connected')
    conn.release()
})
.catch(err => {
    console.error('db conction faid')
})
module.exports = pool;