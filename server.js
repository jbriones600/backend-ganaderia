// ==========================================
// SERVIDOR BACKEND PRINCIPAL (server.js) - VERSIÓN ORGANIZADA
// ==========================================

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db');  
const path = require('path'); // <-- ¡AGREGA ESTA LÍNEA!

// Importar rutas
const especiesRoutes = require('./routes/especiesRoutes');
const animalesRoutes = require('./routes/animalesRoutes');

const razasRoutes = require('./routes/razasRoutes');  
const ubicacionesRoutes = require('./routes/ubicacionesRoutes');

const tiposEventoRoutes = require('./routes/tiposEventoRoutes');

const eventosAnimalRoutes = require('./routes/eventosAnimalRoutes');
 
const produccionRoutes = require('./routes/produccionRoutes');

// Aquí importaremos las futuras rutas: animalesRoutes, usuariosRoutes, etc.

// Inicializar App
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares Globales
app.use(cors());
app.use(express.json());

// --- NUEVO FASE 19: Hacer pública la carpeta 'uploads' ---  
// Esto permite acceder a las fotos vía URL, ej: http://localhost:3000/uploads/foto-vaca.jpg  
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- Definición de Rutas Base ---

// Ruta de bienvenida
app.get('/', (req, res) => {
    res.send('API Ganadera funcionando correctamente.');
});

// Usar las rutas importadas
// Le decimos: "Todo lo que empiece por /api/especies, manéjalo con especiesRoutes"
app.use('/api/especies', especiesRoutes);
app.use('/api/animales', animalesRoutes);

app.use('/api/razas', razasRoutes);  
app.use('/api/ubicaciones', ubicacionesRoutes);

app.use('/api/tipos-evento', tiposEventoRoutes);

app.use('/api/eventos', eventosAnimalRoutes);
  
app.use('/api/produccion', produccionRoutes);




// Iniciar Servidor
// Nota: Ya no necesitamos el bloque de prueba de conexión aquí, 
// la conexión se establece cuando se usa por primera vez en el controlador.
app.listen(PORT, () => {
    console.log(`\n🚀 Servidor backend organizado corriendo en: http://localhost:${PORT}`);
});