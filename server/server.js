import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Base de datos en memoria (puedes cambiarla a una BD real después)
let institutos = [
  { IdInstitutoOK: '100', IdInstitutoBK: '100-1', DesInstituto: 'Liverpool', Alias: 'Liverpool', Matriz: 'S', IdTipoGiroOK: 'IdTipoGiros-IdComercial', IdInstitutoSupOK: '' },
  { IdInstitutoOK: '101', IdInstitutoBK: '101-1', DesInstituto: 'Walmart', Alias: 'Walmart', Matriz: 'S', IdTipoGiroOK: 'IdTipoGiros-IdComercial', IdInstitutoSupOK: '' },
  { IdInstitutoOK: '102', IdInstitutoBK: '102-1', DesInstituto: 'Coppel', Alias: 'Coppel', Matriz: 'S', IdTipoGiroOK: 'IdTipoGiros-IdComercial', IdInstitutoSupOK: '' },
  { IdInstitutoOK: '103', IdInstitutoBK: '103-1', DesInstituto: 'Telcel', Alias: 'Telcel', Matriz: 'S', IdTipoGiroOK: 'IdTipoGiros-IdComercial', IdInstitutoSupOK: '' },
  { IdInstitutoOK: '104', IdInstitutoBK: '104-1', DesInstituto: 'Mercado Libre', Alias: 'Mercado Libre', Matriz: 'S', IdTipoGiroOK: 'IdTipoGiros-IdComercial', IdInstitutoSupOK: '' },
];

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
  res.status(201).json(nuevoInstituto);
});

// PUT: Actualizar un instituto
app.put('/api/institutes/:id', (req, res) => {
  const index = institutos.findIndex(i => i.IdInstitutoOK === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Instituto no encontrado' });
  }
  institutos[index] = { ...institutos[index], ...req.body };
  res.json(institutos[index]);
});

// DELETE: Eliminar un instituto
app.delete('/api/institutes/:id', (req, res) => {
  const index = institutos.findIndex(i => i.IdInstitutoOK === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Instituto no encontrado' });
  }
  const eliminado = institutos.splice(index, 1);
  res.json(eliminado);
});

app.listen(PORT, () => {
  console.log(`✅ Servidor API corriendo en http://localhost:${PORT}`);
});
