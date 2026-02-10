// backend/controllers/razasController.js (CÓDIGO CORRECTO)
const db = require('../config/db');

// --- FUNCIÓN: Obtener razas filtradas por una especie específica ---
// Esta es la función que el router está buscando desesperadamente
const getRazasPorEspecie = async (req, res) => {
    try {
        // Leemos el ID que viene en la URL (ej: /api/razas/1 -> especieId = 1)
        const { especieId } = req.params;
        
        // Seleccionamos solo las razas que coincidan con ese especie_id
        const sqlQuery = 'SELECT * FROM razas WHERE especie_id = ? ORDER BY nombre ASC';
        const [rows] = await db.query(sqlQuery, [especieId]);
        
        // Devolvemos la lista filtrada
        res.json(rows);
    } catch (error) {
        console.error('Error al obtener razas por especie:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};

// ¡IMPORTANTE! Exportamos la función con el nombre correcto
module.exports = {
    getRazasPorEspecie
};