import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import pool from "./database/db.js"; // Forma de importar el pool en ES Modules

//const pool = require("./database/db.js"). Forma de importar el pool en CommonJS

const app = express();

// Middleware para parsear el cuerpo de las peticiones
app.use(bodyParser.json());

// <--- Habilitamos CORS
app.use(cors());

// Puerto donde vamos a escuchar las peticiones
const PORT = 5000
// Encendemos el servidor
app.listen(PORT, () => {
  console.log("Servidor encendido y escuchando en el puerto " + PORT)
})

// Ruta GET para obtener los posts desde la base de datos SQL
app.get('/posts', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM posts ORDER BY id DESC')
    res.json(result.rows) 
  } catch (error) {
    console.error("Error en la consulta GET /posts " + error)
    res.status(500).json({
      error: error.code,
      message: error.message,
    })
  }
})

// Ruta GET + ID para obtener el posts desde la base de datos SQL segun el id solicitado
app.get('/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM posts WHERE id = $1', [id])
    res.json(result.rows)
  } catch (error) {
    console.error("Error en la consulta GET /posts/:id " + error)
    res.status(500).json({
      error: error.code,
      message: error.message,
    })
  }
})

// Ruta POST para crear un nuevo post en la base de datos SQL
app.post('/posts', async (req, res) => {
  try {
    const { titulo, img, descripcion } = req.body
    const values = [titulo, img, descripcion, 0]
    const result = await pool.query('INSERT INTO posts (titulo, img, descripcion, likes) VALUES ($1, $2, $3, $4)', values)
    res.send("Posts creado exitosamente")
  } catch (error) {
    console.error("Error en la consulta POST /posts " + error)
    res.status(500).json({
      error: error.code,
      message: error.message,
    })
  }
})

//Ruta PUT para actualizar un post existente en la base de datos SQL
app.put('/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, img, descripcion, likes } = req.body;
    let consulta = `
    UPDATE posts 
    SET titulo = COALESCE($1, titulo),
    img = COALESCE($2, img),
    descripcion = COALESCE($3, descripcion),
    likes = COALESCE($4, likes)
    WHERE id = $5
    `;
    //let consulta = "UPDATE posts SET titulo = $1, img = $2, descripcion = $3, likes = $4 WHERE id = $5";
    let values = [titulo, img, descripcion, likes, id];
    const result = await pool.query(consulta, values);
    res.send("Post actualizado exitosamente");
  } catch (error) {
    console.error("Error en la consulta PUT /posts " + error);
    res.status(500).json({
      error: error.code,
      message: error.message,
    });
  }
});

//Ruta DELETE para eliminar un post de la base de datos SQL
app.delete('/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let consulta = "DELETE FROM posts WHERE id = $1";
    let values = [id];
    const result = await pool.query(consulta, values);
    res.send("Post eliminado exitosamente");
  } catch (error) {
    console.error("Error en la consulta DELETE /posts " + error);
    res.status(500).json({
      error: error.code,
      message: error.message,
    });
  }
});

