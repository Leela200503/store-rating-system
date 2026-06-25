const mysql = require('mysql2/promise');

async function createDb() {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'Leela@2005'
    });
    await connection.query("CREATE DATABASE IF NOT EXISTS store_rating;");
    console.log("Database created successfully");
    await connection.end();
  } catch (err) {
    console.error(err);
  }
}
createDb();
