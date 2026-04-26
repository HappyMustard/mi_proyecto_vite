import { useState, useEffect } from 'react';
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
import { updateInstituto } from '../../../redux/actions/institutesAction';

export default function EditInstitutoModal({ open, onClose, onInstitutoUpdated, instituto }) {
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

  // Llenar el formulario cuando se abre el modal con un instituto
  useEffect(() => {
    if (instituto && open) {
      setFormData({
        IdInstitutoOK: instituto.IdInstitutoOK || '',
        IdInstitutoBK: instituto.IdInstitutoBK || '',
        DesInstituto: instituto.DesInstituto || '',
        Alias: instituto.Alias || '',
        Matriz: instituto.Matriz || 'S',
        IdTipoGiroOK: instituto.IdTipoGiroOK || 'IdTipoGiros-IdComercial',
        IdInstitutoSupOK: instituto.IdInstitutoSupOK || '',
      });
      setError('');
    }
  }, [instituto, open]);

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
      await updateInstituto(instituto.IdInstitutoOK, formData);
      onInstitutoUpdated();
      onClose();
    } catch (err) {
      setError('Error al actualizar instituto: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Editar Instituto</DialogTitle>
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
            disabled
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
          {loading ? 'Guardando...' : 'Actualizar'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
