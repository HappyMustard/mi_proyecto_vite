# API de Institutos - Guía de Uso

## Estructura
```
mi_proyecto_vite/
├── server/              (API con Express)
│   ├── server.js
│   └── package.json
├── src/                 (Cliente React)
│   └── security/redux/actions/institutesAction.js
└── package.json         (Frontend)
```

## Iniciar el proyecto

### 1. Terminal 1 - Inicia el servidor API:
```bash
cd server
npm start
```
Verás: `✅ Servidor API corriendo en http://localhost:3001`

### 2. Terminal 2 - Inicia el cliente Vite:
```bash
npm run dev
```

## Endpoints disponibles

| Método | URL | Descripción |
|--------|-----|------------|
| GET | `/api/institutes` | Obtener todos los institutos |
| GET | `/api/institutes/:id` | Obtener un instituto por ID |
| POST | `/api/institutes` | Crear un nuevo instituto |
| PUT | `/api/institutes/:id` | Actualizar un instituto |
| DELETE | `/api/institutes/:id` | Eliminar un instituto |

## Ejemplos de uso en tu código

### Obtener institutos (ya está en tus actions):
```javascript
import { getInstitutesAll } from './actions/institutesAction';

const institutos = await getInstitutesAll();
```

### Agregar un nuevo instituto:
```javascript
import { addInstituto } from './actions/institutesAction';

const nuevoInstituto = {
  IdInstitutoOK: '105',
  IdInstitutoBK: '105-1',
  DesInstituto: 'Nuevo Instituto',
  Alias: 'NI',
  Matriz: 'S',
  IdTipoGiroOK: 'IdTipoGiros-IdComercial',
  IdInstitutoSupOK: ''
};

await addInstituto(nuevoInstituto);
```

### Actualizar un instituto:
```javascript
import { updateInstituto } from './actions/institutesAction';

await updateInstituto('100', {
  DesInstituto: 'Liverpool Actualizado'
});
```

### Eliminar un instituto:
```javascript
import { deleteInstituto } from './actions/institutesAction';

await deleteInstituto('100');
```

## Notas
- La API usa una base de datos en memoria (se pierden los datos al reiniciar el servidor)
- Para persistencia real, integra MongoDB, PostgreSQL, etc.
- CORS está habilitado para permite peticiones desde `http://localhost:3000` (Vite)
