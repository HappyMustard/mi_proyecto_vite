import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import { addInstituto } from '../../../redux/actions/institutesAction';

export default function AddInstitutoModal({ open, onClose, onInstitutoAdded }) {
  const [formData, setFormData] = useState({
    IdInstitutoOK: '',
    IdInstitutoBK: '',
    DesInstituto: '',
    Alias: '',
    Matriz: 'S',
    IdTipoGiroOK: 'IdTipoGiros-IdComercial',
    IdInstitutoSupOK: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (checked ? 'S' : 'N') : value,
    });
  };

  const handleSubmit = async () => {
    // Validaciones básicas
    if (!formData.IdInstitutoOK || !formData.DesInstituto) {
      setError('ID Instituto y Descripción son obligatorios');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await addInstituto(formData);
      // Limpiar formulario y cerrar modal
      setFormData({
        IdInstitutoOK: '',
        IdInstitutoBK: '',
        DesInstituto: '',
        Alias: '',
        Matriz: 'S',
        IdTipoGiroOK: 'IdTipoGiros-IdComercial',
        IdInstitutoSupOK: '',
      });
      onInstitutoAdded();
      onClose();
    } catch (err) {
      setError('Error al agregar instituto: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Agregar Nuevo Instituto</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
          {error && (
            <Box sx={{ color: 'error.main', mb: 1 }}>
              {error}
            </Box>
          )}

          <TextField
            label="ID Instituto OK"
            name="IdInstitutoOK"
            value={formData.IdInstitutoOK}
            onChange={handleChange}
            fullWidth
            required
          />

          <TextField
            label="ID Instituto BK"
            name="IdInstitutoBK"
            value={formData.IdInstitutoBK}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Descripción Instituto"
            name="DesInstituto"
            value={formData.DesInstituto}
            onChange={handleChange}
            fullWidth
            required
          />

          <TextField
            label="Alias"
            name="Alias"
            value={formData.Alias}
            onChange={handleChange}
            fullWidth
          />

          <FormControlLabel
            control={
              <Checkbox
                name="Matriz"
                checked={formData.Matriz === 'S'}
                onChange={handleChange}
              />
            }
            label="¿Es Matriz?"
          />

          <TextField
            label="ID Tipo Giro OK"
            name="IdTipoGiroOK"
            value={formData.IdTipoGiroOK}
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="ID Instituto Sup OK"
            name="IdInstitutoSupOK"
            value={formData.IdInstitutoSupOK}
            onChange={handleChange}
            fullWidth
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button 
          onClick={handleSubmit} 
          variant="contained"
          disabled={loading}
        >
          {loading ? 'Guardando...' : 'Agregar'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
