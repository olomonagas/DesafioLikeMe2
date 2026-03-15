// En el package.json tiene como type: "module", por lo que se usa ese tipo de importacion y exportacion

import pkg from 'pg'; // Forma de importar el pool en ES Modules
const { Pool } = pkg;
//const {Pool} = require ('pg'); Esta es la forma de importar el pool en CommonJS

import 'dotenv/config'; // Forma de cargar variables de entorno desde el archivo .env en ES Modules
//require('dotenv').config(); Forma de cargar variables de entorno desde el archivo .env en CommonJS


const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: 5432,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    allowExitOnIdle: true
});

const gethealth = async () => {
    try {
        const result = await pool.query('SELECT NOW()');
        // const result2 = await pool.query('SELECT * FROM posts'). Probar la conexion con la tabla posts
        // console.log(result2.rows);
        console.log("Base de datos conectada y funcionando a las " + result.rows[0].now);
    } catch (error) {
        console.error("Error conectando a la base de datos " + error.message);
    }
};

gethealth()

export default pool // Forma de exportar en ES Modules
//module.exports = pool. Forma de exportar en CommonJS
