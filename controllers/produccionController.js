// backend/controllers/produccionController.js (CORREGIDO FINAL)
const db = require('../config/db');

// --- REGISTRAR PRODUCCIÓN DE LECHE (POST /api/produccion) ---
const createProduccion = async (req, res) => {
    try {
        const { animal_id, fecha_produccion, litros, jornada } = req.body;

        if (!animal_id || !fecha_produccion || !litros || !jornada) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios (animal, fecha, litros, jornada)' });
        }

        if (isNaN(litros) || litros <= 0) {
            return res.status(400).json({ error: 'La cantidad de litros debe ser un número positivo' });
        }

        const sqlQuery = `
            INSERT INTO produccion_leche (animal_id, fecha, litros, jornada)
            VALUES (?, ?, ?, ?)
        `;

        const [result] = await db.query(sqlQuery, [animal_id, fecha_produccion, parseFloat(litros), jornada]);

        res.status(201).json({ 
            message: 'Registro de producción guardado exitosamente', 
            produccionId: result.insertId 
        });

    } catch (error) {
        console.error('Error al registrar producción:', error);
        res.status(500).json({ error: 'Error interno al guardar el registro de producción' });
    }
};

// --- OBTENER HISTORIAL DE PRODUCCIÓN DE UN ANIMAL (GET /api/produccion/animal/:animalId) ---
const getProduccionPorAnimal = async (req, res) => {
    try {
        const { animalId } = req.params;
        const sqlQuery = `
            SELECT 
                produccion_id,
                fecha AS fecha_produccion,
                litros,
                jornada
                -- SE ELIMINÓ LA LÍNEA: fecha_registro
            FROM produccion_leche
            WHERE animal_id = ?
            ORDER BY fecha DESC, jornada ASC;
        `;
        const [rows] = await db.query(sqlQuery, [animalId]);
        res.json(rows);
    } catch (error) {
        console.error('Error al obtener producción del animal:', error);
        res.status(500).json({ error: 'Error interno al obtener el historial de producción' });
    }
};

module.exports = {
    createProduccion,
    getProduccionPorAnimal
};