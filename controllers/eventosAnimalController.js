// controllers/eventosAnimalController.js
const db = require('../config/db');

// --- OBTENER HISTORIAL DE UN ANIMAL (GET /api/eventos/animal/:animalId) ---
const getEventosPorAnimal = async (req, res) => {
    try {
        const { animalId } = req.params;
        const sqlQuery = `
            SELECT 
                ev.evento_id,
                ev.fecha_evento,
                ev.descripcion,
                ev.costo_asociado,
                te.nombre AS tipo_evento_nombre,
                te.categoria AS tipo_evento_categoria,
                CONCAT(t.nombres, ' ', t.apellidos) AS realizado_por_nombre
            FROM eventos_animal ev
            JOIN tipos_evento te ON ev.tipo_evento_id = te.tipo_evento_id
            LEFT JOIN trabajadores t ON ev.realizado_por_id = t.trabajador_id
            WHERE ev.animal_id = ?
            ORDER BY ev.fecha_evento DESC; -- Los más recientes primero
        `;
        const [rows] = await db.query(sqlQuery, [animalId]);
        res.json(rows);
    } catch (error) {
        console.error('Error al obtener historial del animal:', error);
        res.status(500).json({ error: 'Error interno al obtener el historial' });
    }
};

// --- REGISTRAR NUEVO EVENTO (POST /api/eventos) ---
const createEvento = async (req, res) => {
    try {
        const { 
            animal_id, tipo_evento_id, fecha_evento, 
            descripcion, costo_asociado, realizado_por_id 
        } = req.body;

        // Validaciones básicas
        if (!animal_id || !tipo_evento_id || !fecha_evento) {
            return res.status(400).json({ error: 'Faltan datos obligatorios (animal, tipo de evento o fecha)' });
        }

        const sqlQuery = `
            INSERT INTO eventos_animal (animal_id, tipo_evento_id, fecha_evento, descripcion, costo_asociado, realizado_por_id)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        const [result] = await db.query(sqlQuery, [
            animal_id,
            tipo_evento_id,
            fecha_evento,
            descripcion || null,
            costo_asociado || 0.00,
            realizado_por_id || null // Por ahora puede ser null, luego lo enlazaremos con trabajadores reales
        ]);

        res.status(201).json({ 
            message: 'Evento registrado exitosamente', 
            eventoId: result.insertId 
        });

    } catch (error) {
        console.error('Error al registrar evento:', error);
        res.status(500).json({ error: 'Error interno al registrar el evento' });
    }
};

module.exports = {
    getEventosPorAnimal,
    createEvento
};