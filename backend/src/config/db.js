const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",          // your PostgreSQL username
  host: "localhost",         // usually localhost
  database: "ecommerce_db",  // must exist in PostgreSQL
  password: "0000",  // replace with your real password
  port: 5432
});

module.exports = pool;
