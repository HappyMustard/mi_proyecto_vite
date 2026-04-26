import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3001;

// Configuración para obtener __dirname en módulos ES6
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

// Rutas a los archivos JSON
const institutesFile = path.join(__dirname, '../db/security/json/institutes.json');

// Función para leer datos del archivo JSON
function readInstitutes() {
  try {
    if (fs.existsSync(institutesFile)) {
      const data = fs.readFileSync(institutesFile, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error leyendo institutos:', error);
  }
  return [
    { IdInstitutoOK: '100', IdInstitutoBK: '100-1', DesInstituto: 'Liverpool', Alias: 'Liverpool', Matriz: 'S', IdTipoGiroOK: 'IdTipoGiros-IdComercial', IdInstitutoSupOK: '' },
    { IdInstitutoOK: '101', IdInstitutoBK: '101-1', DesInstituto: 'Walmart', Alias: 'Walmart', Matriz: 'S', IdTipoGiroOK: 'IdTipoGiros-IdComercial', IdInstitutoSupOK: '' },
    { IdInstitutoOK: '102', IdInstitutoBK: '102-1', DesInstituto: 'Coppel', Alias: 'Coppel', Matriz: 'S', IdTipoGiroOK: 'IdTipoGiros-IdComercial', IdInstitutoSupOK: '' },
    { IdInstitutoOK: '103', IdInstitutoBK: '103-1', DesInstituto: 'Telcel', Alias: 'Telcel', Matriz: 'S', IdTipoGiroOK: 'IdTipoGiros-IdComercial', IdInstitutoSupOK: '' },
    { IdInstitutoOK: '104', IdInstitutoBK: '104-1', DesInstituto: 'Mercado Libre', Alias: 'Mercado Libre', Matriz: 'S', IdTipoGiroOK: 'IdTipoGiros-IdComercial', IdInstitutoSupOK: '' },
  ];
}

// Función para guardar datos en el archivo JSON
function saveInstitutes(institutos) {
  try {
    fs.writeFileSync(institutesFile, JSON.stringify(institutos, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error guardando institutos:', error);
  }
}

// Cargar institutos al iniciar
let institutos = readInstitutes();

// GET: Obtener todos los institutos
app.get('/api/institutes', (req, res) => {
  res.json(institutos);
});

// GET: Obtener un instituto por ID
app.get('/api/institutes/:id', (req, res) => {
  const instituto = institutos.find(i => i.IdInstitutoOK === req.params.id);
  if (!instituto) {
    return res.status(404).json({ error: 'Instituto no encontrado' });
  }
  res.json(instituto);
});

// POST: Crear un nuevo instituto
app.post('/api/institutes', (req, res) => {
  const nuevoInstituto = req.body;
  institutos.push(nuevoInstituto);
  saveInstitutes(institutos); // Guardar en JSON
  res.status(201).json(nuevoInstituto);
});

// PUT: Actualizar un instituto
app.put('/api/institutes/:id', (req, res) => {
  const index = institutos.findIndex(i => i.IdInstitutoOK === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Instituto no encontrado' });
  }
  institutos[index] = { ...institutos[index], ...req.body };
  saveInstitutes(institutos); // Guardar en JSON
  res.json(institutos[index]);
});

// DELETE: Eliminar un instituto
app.delete('/api/institutes/:id', (req, res) => {
  const index = institutos.findIndex(i => i.IdInstitutoOK === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Instituto no encontrado' });
  }
  const eliminado = institutos.splice(index, 1);
  saveInstitutes(institutos); // Guardar en JSON
  res.json(eliminado);
});

app.listen(PORT, () => {
  console.log(`✅ Servidor API corriendo en http://localhost:${PORT}`);
});
