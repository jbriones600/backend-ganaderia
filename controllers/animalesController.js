// controllers/animalesController.js (ACTUALIZADO PARA FASE 8)
const db = require('../config/db');

// --- OBTENER TODOS LOS ANIMALES ACTIVOS (GET) ---
const getAnimales = async (req, res) => {
    try {
        const sqlQuery = `
            SELECT 
                a.animal_id, a.codigo_arete, a.nombre_alias, a.sexo, a.fecha_nacimiento, a.estado, a.especie_id, a.raza_id, a.ubicacion_actual_id, a.origen,
                e.nombre AS especie_nombre,
                r.nombre AS raza_nombre,
                u.nombre AS ubicacion_nombre
            FROM animales a
            LEFT JOIN especies e ON a.especie_id = e.especie_id
            LEFT JOIN razas r ON a.raza_id = r.raza_id
            LEFT JOIN ubicaciones u ON a.ubicacion_actual_id = u.ubicacion_id
            WHERE a.estado = 'Activo'  -- <-- ¡CAMBIO IMPORTANTE! Solo mostrar activos
            ORDER BY a.animal_id DESC;
        `;
        const [rows] = await db.query(sqlQuery);
        res.json(rows);
    } catch (error) {
        console.error('Error al obtener animales:', error);
        res.status(500).json({ error: 'Error interno al obtener la lista de animales' });
    }
};

// --- CREAR UN NUEVO ANIMAL (POST) ---
// (Esta función createAnimal NO CAMBIA, déjala como estaba)
const createAnimal = async (req, res) => {
   // ... (código existente de createAnimal) ...
   try {
        const { codigo_arete, nombre_alias, especie_id, raza_id, sexo, fecha_nacimiento, ubicacion_actual_id, origen } = req.body;
        if (!codigo_arete || !especie_id || !sexo) { return res.status(400).json({ error: 'Faltan datos obligatorios' }); }
        const sqlQuery = `INSERT INTO animales (codigo_arete, nombre_alias, especie_id, raza_id, sexo, fecha_nacimiento, ubicacion_actual_id, origen) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
        const [result] = await db.query(sqlQuery, [codigo_arete, nombre_alias || null, especie_id, raza_id || null, sexo, fecha_nacimiento || null, ubicacion_actual_id || null, origen || null]);
        res.status(201).json({ message: 'Animal registrado exitosamente', animalId: result.insertId });
    } catch (error) {
        console.error('Error al crear animal:', error);
        if (error.code === 'ER_DUP_ENTRY') { return res.status(409).json({ error: 'El código de arete ya existe.' }); }
        res.status(500).json({ error: 'Error interno al registrar el animal' });
    }
};

// --- NUEVO: ELIMINAR (BORRADO LÓGICO) UN ANIMAL (DELETE) ---
const deleteAnimal = async (req, res) => {
    try {
        const { id } = req.params; // Obtenemos el ID de la URL (ej: /api/animales/5)

        // No borramos, actualizamos el estado a 'Inactivo'
        const sqlQuery = 'UPDATE animales SET estado = ? WHERE animal_id = ?';
        const [result] = await db.query(sqlQuery, ['Inactivo', id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Animal no encontrado' });
        }

        res.json({ message: 'Animal marcado como inactivo exitosamente' });
    } catch (error) {
        console.error('Error al eliminar animal:', error);
        res.status(500).json({ error: 'Error interno al intentar eliminar el animal' });
    }
};

// --- NUEVO: ACTUALIZAR UN ANIMAL EXISTENTE (PUT) ---  
const updateAnimal = async (req, res) => {  
    try {  
        const { id } = req.params; // ID del animal a editar  
        // Obtenemos los datos del cuerpo de la petición  
        const {   
            codigo_arete, nombre_alias, especie_id, raza_id,   
            sexo, fecha_nacimiento, ubicacion_actual_id, origen   
        } = req.body;  
  
        // Validaciones básicas (igual que en create)  
        if (!codigo_arete || !especie_id || !sexo) {  
            return res.status(400).json({ error: 'Faltan datos obligatorios para la actualización' });  
        }  
  
        const sqlQuery = `  
            UPDATE animales   
            SET codigo_arete = ?, nombre_alias = ?, especie_id = ?, raza_id = ?,   
                sexo = ?, fecha_nacimiento = ?, ubicacion_actual_id = ?, origen = ?  
            WHERE animal_id = ?  
        `;  
  
        const [result] = await db.query(sqlQuery, [  
            codigo_arete,   
            nombre_alias || null,   
            especie_id,   
            raza_id || null,   
            sexo,   
            fecha_nacimiento || null,   
            ubicacion_actual_id || null,   
            origen || null,  
            id // El ID va al final para el WHERE  
        ]);  
  
        if (result.affectedRows === 0) {  
            return res.status(404).json({ error: 'Animal no encontrado para actualizar' });  
        }  
  
        res.json({ message: 'Datos del animal actualizados exitosamente' });  
  
    } catch (error) {  
        console.error('Error al actualizar animal:', error);  
        // Manejo de error de arete duplicado (si intentan cambiarlo a uno que ya existe)  
        if (error.code === 'ER_DUP_ENTRY') {  
            return res.status(409).json({ error: 'El código de arete ya está en uso por otro animal.' });  
        }  
        res.status(500).json({ error: 'Error interno al actualizar el animal' });  
    }  
};  
  
// ¡Actualiza las exportaciones!  
module.exports = {  
    getAnimales,  
    createAnimal,  
    deleteAnimal,  
    updateAnimal // <-- NUEVO  
};