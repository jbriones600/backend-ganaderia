const db = require('../config/db');
const getRazas = async (req, res) => {
    try {
        // Obtenemos las razas y el nombre de su especie asociada
        const sql = `SELECT r.raza_id, r.nombre, r.especie_id, e.nombre as especie_nombre 
                     FROM razas r JOIN especies e ON r.especie_id = e.especie_id`;
        const [rows] = await db.query(sql);
        res.json(rows);
    } catch (error) {
        console.error('Error al obtener razas:', error);
        res.status(500).json({ error: 'Error interno' });
    }
};
module.exports = { getRazas };