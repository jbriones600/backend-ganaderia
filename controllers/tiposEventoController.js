const db = require('../config/db');
const getTiposEvento = async (req, res) => {
    try {
        // Ordenamos por categoría para que sea más fácil de leer en el frontend
        const [rows] = await db.query('SELECT * FROM tipos_evento ORDER BY categoria, nombre');
        res.json(rows);
    } catch (error) {
        console.error('Error al obtener tipos de evento:', error);
        res.status(500).json({ error: 'Error interno' });
    }
};
module.exports = { getTiposEvento };