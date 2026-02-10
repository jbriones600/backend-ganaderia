// backend/controllers/animalesController.js (CÓDIGO COMPLETO CORREGIDO)
const db = require('../config/db');

// --- OBTENER TODOS LOS ANIMALES (LISTA PRINCIPAL) ---
const getAnimales = async (req, res) => {
    try {
        const sqlQuery = `
            SELECT 
                a.animal_id,
                a.codigo_arete,
                a.nombre_alias,
                a.fecha_nacimiento,
                a.sexo,
                a.estado,
                e.nombre as especie_nombre,
                r.nombre as raza_nombre,
                u.nombre as ubicacion_nombre,
                a.foto_url
            FROM animales a
            LEFT JOIN especies e ON a.especie_id = e.especie_id
            LEFT JOIN razas r ON a.raza_id = r.raza_id
            LEFT JOIN ubicaciones u ON a.ubicacion_actual_id = u.ubicacion_id
            WHERE a.estado = 'Activo'
            ORDER BY a.fecha_registro DESC
        `;
        const [rows] = await db.query(sqlQuery);
        res.json(rows);
    } catch (error) {
        console.error('Error al obtener animales:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};

// --- REGISTRAR UN NUEVO ANIMAL ---
const createAnimal = async (req, res) => {
    try {
        const {
            codigo_arete, nombre_alias, especie_id, raza_id, sexo,
            fecha_nacimiento, ubicacion_actual_id, origen, padre_id, madre_id
        } = req.body;

        // Validaciones básicas
        if (!codigo_arete || !especie_id || !sexo || !fecha_nacimiento || !ubicacion_actual_id) {
            return res.status(400).json({ error: 'Faltan campos obligatorios' });
        }

        // Verificar duplicados del código de arete
        const [existing] = await db.query('SELECT animal_id FROM animales WHERE codigo_arete = ?', [codigo_arete]);
        if (existing.length > 0) {
            return res.status(400).json({ error: 'El código de arete ya existe' });
        }

        const sqlQuery = `
            INSERT INTO animales (codigo_arete, nombre_alias, especie_id, raza_id, sexo, fecha_nacimiento, ubicacion_actual_id, origen, padre_id, madre_id)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        
        // Usamos 'null' si los campos opcionales vienen vacíos o indefinidos
        const values = [
            codigo_arete,
            nombre_alias || null,
            especie_id,
            raza_id || null,
            sexo,
            fecha_nacimiento,
            ubicacion_actual_id,
            origen || null,
            padre_id || null,
            madre_id || null
        ];

        const [result] = await db.query(sqlQuery, values);
        res.status(201).json({ message: 'Animal registrado exitosamente', animalId: result.insertId });

    } catch (error) {
        console.error('Error al registrar animal:', error);
        res.status(500).json({ error: 'Error interno al registrar el animal' });
    }
};

// --- ACTUALIZAR UN ANIMAL EXISTENTE (PUT) ---
const updateAnimal = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            codigo_arete, nombre_alias, especie_id, raza_id, sexo,
            fecha_nacimiento, ubicacion_actual_id, origen, padre_id, madre_id
        } = req.body;

        if (!codigo_arete || !especie_id || !sexo || !fecha_nacimiento || !ubicacion_actual_id) {
            return res.status(400).json({ error: 'Faltan campos obligatorios' });
        }

        // Verificar duplicados de arete (excluyendo al animal actual)
        const [existing] = await db.query(
            'SELECT animal_id FROM animales WHERE codigo_arete = ? AND animal_id != ?',
            [codigo_arete, id]
        );
        if (existing.length > 0) {
            return res.status(400).json({ error: 'El código de arete ya está en uso por otro animal' });
        }

        const sqlQuery = `
            UPDATE animales 
            SET codigo_arete = ?, nombre_alias = ?, especie_id = ?, raza_id = ?, sexo = ?, 
                fecha_nacimiento = ?, ubicacion_actual_id = ?, origen = ?, padre_id = ?, madre_id = ?
            WHERE animal_id = ?
        `;

        const values = [
            codigo_arete,
            nombre_alias || null,
            especie_id,
            raza_id || null,
            sexo,
            fecha_nacimiento,
            ubicacion_actual_id,
            origen || null,
            padre_id || null,
            madre_id || null,
            id
        ];

        const [result] = await db.query(sqlQuery, values);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Animal no encontrado' });
        }

        res.json({ message: 'Animal actualizado exitosamente' });

    } catch (error) {
        console.error('Error al actualizar animal:', error);
        res.status(500).json({ error: 'Error interno al actualizar el animal' });
    }
};

// --- ELIMINAR (SOFT DELETE) UN ANIMAL ---
const deleteAnimal = async (req, res) => {
    try {
        const { id } = req.params;
        const sqlQuery = "UPDATE animales SET estado = 'Inactivo' WHERE animal_id = ?";
        const [result] = await db.query(sqlQuery, [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Animal no encontrado' });
        }
        res.json({ message: 'Animal marcado como inactivo' });
    } catch (error) {
        console.error('Error al eliminar animal:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};

// --- NUEVO: OBTENER DETALLES COMPLETOS DE UN ANIMAL POR ID (Incluyendo nombres de padres) ---
const getAnimalDetailsById = async (req, res) => {
    try {
        const { id } = req.params;
        const sqlQuery = `
            SELECT 
                a.*,
                e.nombre as especie_nombre,
                r.nombre as raza_nombre,
                u.nombre as ubicacion_nombre,
                -- Self-joins para obtener los códigos de los padres
                padre.codigo_arete as padre_codigo,
                padre.nombre_alias as padre_alias,
                madre.codigo_arete as madre_codigo,
                madre.nombre_alias as madre_alias
            FROM animales a
            LEFT JOIN especies e ON a.especie_id = e.especie_id
            LEFT JOIN razas r ON a.raza_id = r.raza_id
            LEFT JOIN ubicaciones u ON a.ubicacion_actual_id = u.ubicacion_id
            -- Join para el padre
            LEFT JOIN animales padre ON a.padre_id = padre.animal_id
            -- Join para la madre
            LEFT JOIN animales madre ON a.madre_id = madre.animal_id
            WHERE a.animal_id = ? AND a.estado = 'Activo'
        `;

        const [rows] = await db.query(sqlQuery, [id]);

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Animal no encontrado' });
        }

        res.json(rows[0]); // Devolvemos solo el primer resultado
    } catch (error) {
        console.error('Error al obtener detalles del animal:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};

// Exportar TODAS las funciones
module.exports = {
    getAnimales,
    createAnimal,
    deleteAnimal,
    updateAnimal,
    getAnimalDetailsById
};