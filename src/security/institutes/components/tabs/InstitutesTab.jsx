import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import InstitutesTable from "../tables/InstitutesTable";
import AddInstitutoModal from "../modals/AddInstitutoModal";
import { GET_DATA_START } from "../../../redux/thunks";
import { Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

export default function InstitutesTab() {
  const dispatch = useDispatch();
  const [openModal, setOpenModal] = useState(false);
  
  // Obtener institutos desde Redux
  const institutos = useSelector((state) => state.institutesReducer.institutesDataArr);

  useEffect(() => {
    // Cargar datos de la API al montar el componente
    dispatch(GET_DATA_START());
  }, [dispatch]);

  return (
    <Box>
      <h2>Tab con la tabla de la coleccion de Institutos</h2>
      
      {/* Botón para agregar nuevo instituto */}
      <Button 
        variant="contained" 
        startIcon={<AddIcon />}
        onClick={() => setOpenModal(true)}
        sx={{ mb: 2 }}
      >
        Agregar Instituto
      </Button>

      {/* Modal para agregar */}
      <AddInstitutoModal 
        open={openModal} 
        onClose={() => setOpenModal(false)}
        onInstitutoAdded={() => {
          // Recargar la lista después de agregar
          dispatch(GET_DATA_START());
        }}
      />

      {/* Tabla con los datos de la API */}
      <InstitutesTable data={institutos} />
    </Box>
  );
}
