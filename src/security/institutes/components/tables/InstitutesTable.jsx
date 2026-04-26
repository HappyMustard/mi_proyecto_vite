
import { MaterialReactTable } from 'material-react-table';
import { Box, Button, Tooltip, IconButton } from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

//Columns Table Definition.
const InstitutesColumns = [
    {
      accessorKey: "IdInstitutoOK",
      header: "ID OK",
      size: 30, //small column
    },
    {
      accessorKey: "IdInstitutoBK",
      header: "ID BK",
      size: 30, //small column
    },
    {
      accessorKey: "DesInstituto",
      header: "INSTITUTO",
      size: 150, //small column
    },
    {
      accessorKey: "Alias",
      header: "ALIAS",
      size: 50, //small column
    },
    {
      accessorKey: "Matriz",
      header: "MATRIZ",
      size: 30, //small column
    },
    {
      accessorKey: "IdTipoGiroOK",
      header: "GIRO",
      size: 150, //small column
    },
    {
      accessorKey: "IdInstitutoSupOK",
      header: "ID OK SUP",
      size: 30, //small column
    },
  ];

  const InstitutesTable = ({ data = [], onEdit, onDelete }) => {
    return (
        <Box>
          <Box>
            <MaterialReactTable
             columns={InstitutesColumns}
             data={data}
             enableRowActions
             positionActionsColumn="last"
             renderRowActions={({ row }) => (
               <Box sx={{ display: 'flex', gap: 1 }}>
                 <Tooltip title="Editar">
                   <IconButton
                     color="primary"
                     size="small"
                     onClick={() => onEdit && onEdit(row.original)}
                   >
                     <EditIcon fontSize="small" />
                   </IconButton>
                 </Tooltip>
                 <Tooltip title="Eliminar">
                   <IconButton
                     color="error"
                     size="small"
                     onClick={() => onDelete && onDelete(row.original)}
                   >
                     <DeleteIcon fontSize="small" />
                   </IconButton>
                 </Tooltip>
               </Box>
             )}
            />
          </Box>
        </Box>
      );
  };

  export default InstitutesTable;
   