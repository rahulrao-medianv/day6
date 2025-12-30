const {Pool} = require('pg');

const dotenv = require('dotenv');

dotenv.config();

const pool = new Pool ({
    user:process.env.DB_USER,
    host:process.env.DB_HOST,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    port:process.env.DB_PORT

});

pool.on('connect',()=>{
    console.log("Database Connected Successfully")
});

module.exports = pool;
