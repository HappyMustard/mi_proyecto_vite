import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import InstitutesTable from "../tables/InstitutesTable";
import AddInstitutoModal from "../modals/AddInstitutoModal";
import EditInstitutoModal from "../modals/EditInstitutoModal";
import DeleteInstitutoModal from "../modals/DeleteInstitutoModal";
import { GET_DATA_START } from "../../../redux/thunks";
import { Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

export default function InstitutesTab() {
  const dispatch = useDispatch();
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [selectedInstituto, setSelectedInstituto] = useState(null);
  
  // Obtener institutos desde Redux
  const institutos = useSelector((state) => state.institutesReducer.institutesDataArr);

  useEffect(() => {
    // Cargar datos de la API al montar el componente
    dispatch(GET_DATA_START());
  }, [dispatch]);

  const handleEdit = (instituto) => {
    setSelectedInstituto(instituto);
    setOpenEditModal(true);
  };

  const handleDelete = (instituto) => {
    setSelectedInstituto(instituto);
    setOpenDeleteModal(true);
  };

  const handleReload = () => {
    dispatch(GET_DATA_START());
  };

  return (
    <Box>
      <h2>Tab con la tabla de la coleccion de Institutos</h2>
      
      {/* Botón para agregar nuevo instituto */}
      <Button 
        variant="contained" 
        startIcon={<AddIcon />}
        onClick={() => setOpenAddModal(true)}
        sx={{ mb: 2 }}
      >
        Agregar Instituto
      </Button>

      {/* Modal para agregar */}
      <AddInstitutoModal 
        open={openAddModal} 
        onClose={() => setOpenAddModal(false)}
        onInstitutoAdded={handleReload}
      />

      {/* Modal para editar */}
      <EditInstitutoModal
        open={openEditModal}
        onClose={() => {
          setOpenEditModal(false);
          setSelectedInstituto(null);
        }}
        onInstitutoUpdated={handleReload}
        instituto={selectedInstituto}
      />

      {/* Modal para eliminar */}
      <DeleteInstitutoModal
        open={openDeleteModal}
        onClose={() => {
          setOpenDeleteModal(false);
          setSelectedInstituto(null);
        }}
        onInstitutoDeleted={handleReload}
        instituto={selectedInstituto}
      />

      {/* Tabla con los datos de la API */}
      <InstitutesTable 
        data={institutos}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </Box>
  );
}
