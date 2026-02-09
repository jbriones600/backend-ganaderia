// config/db.js
const mysql = require('mysql2');
require('dotenv').config(); // Necesitamos cargar las variables de entorno aquí también

// Creamos el pool de conexiones
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Convertimos el pool para que use Promesas (async/await)
// Esto hará que nuestro código en los controladores sea mucho más limpio y moderno.
const db = pool.promise();

console.log('Configuración de base de datos cargada.');

// Exportamos la conexión "promisificada" para usarla en otros archivos
module.exports = db;