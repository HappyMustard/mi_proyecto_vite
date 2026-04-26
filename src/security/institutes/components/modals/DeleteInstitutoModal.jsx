import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { deleteInstituto } from '../../../redux/actions/institutesAction';
import { useState } from 'react';

export default function DeleteInstitutoModal({ open, onClose, onInstitutoDeleted, instituto }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDelete = async () => {
    setLoading(true);
    setError('');

    try {
      await deleteInstituto(instituto.IdInstitutoOK);
      onInstitutoDeleted();
      onClose();
    } catch (err) {
      setError('Error al eliminar instituto: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ color: 'error.main' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <DeleteIcon />
          Eliminar Instituto
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
          {error && (
            <Box sx={{ color: 'error.main', mb: 1 }}>
              {error}
            </Box>
          )}
          <Typography>
            ¿Está seguro de que desea eliminar el instituto <strong>{instituto?.DesInstituto}</strong>?
          </Typography>
          <Typography variant="body2" sx={{ color: 'warning.main' }}>
            Esta acción no se puede deshacer.
          </Typography>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button 
          onClick={handleDelete}
          variant="contained"
          color="error"
          disabled={loading}
        >
          {loading ? 'Eliminando...' : 'Eliminar'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
