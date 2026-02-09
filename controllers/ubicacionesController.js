const db = require('../config/db');
const getUbicaciones = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM ubicaciones');
        res.json(rows);
    } catch (error) {
        console.error('Error al obtener ubicaciones:', error);
        res.status(500).json({ error: 'Error interno' });
    }
};
module.exports = { getUbicaciones };