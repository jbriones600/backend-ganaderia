// controllers/especiesController.js
const db = require('../config/db'); // Importamos la conexión que acabamos de crear

// Función para obtener todas las especies
const getEspecies = async (req, res) => {
    try {
        // Usamos 'await' para esperar la respuesta de la base de datos
        const [rows, fields] = await db.query('SELECT * FROM especies');
        
        // Enviamos los resultados (las filas) como JSON
        res.json(rows);
    } catch (error) {
        console.error('Error al obtener especies:', error);
        // Si falla, enviamos un error 500 al cliente
        res.status(500).json({ error: 'Error interno del servidor al obtener especies' });
    }
};

// Aquí podríamos añadir más funciones: createEspecie, updateEspecie, deleteEspecie...

// Exportamos las funciones para usarlas en las rutas
module.exports = {
    getEspecies
};