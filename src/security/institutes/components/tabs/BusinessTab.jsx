import { Box } from "@mui/material";
import { useState } from "react";
import BusinessNavTab from "./BusinessNavTab";
import InfoAdTab from "./InfoAdTab";
import FilesTab from "./FilesTab";
import PhonesTab from "./PhonesTab";
import AddressesTab from "./AddressesTab";
import WebAdressesTab from "./WebAdressesTab";

export default function BusinessTab() {
   
   const [currentRowInBusinessTab, setCurrentRowInBusinessTab] = useState(1);
   const [currentNameTabInBusinessTab, setCurrentNameTabInBusinessTab] = useState("NEGOCIOS");
   
   return ( 
      <Box>   
            <BusinessNavTab
                currentRowInBusinessTab={currentRowInBusinessTab}  
                setCurrentNameTabInBusinessTab={setCurrentNameTabInBusinessTab}   
            />

            {/* <h2>Tab con la tabla del subdocumento de Negocios de la coleccion de Institutos</h2>
            <h2>Este debera abrir otro NAVTAB DE NEGOCIOS porque tiene subdocumentos no es un objeto final</h2> */}
            
            {console.log(currentNameTabInBusinessTab)}
            {/* {currentNameTabInBusinessTab == "NEGOCIOS" && <BusinessTab />} */}
            
            {currentNameTabInBusinessTab == "INFO ADICIONAL" && <InfoAdTab />}
            {currentNameTabInBusinessTab == "ARCHIVOS" && <FilesTab />}
            {currentNameTabInBusinessTab == "TELEFONOS" && <PhonesTab />}
            {currentNameTabInBusinessTab == "DIR WEBS" && <WebAdressesTab />}
            {currentNameTabInBusinessTab == "DOMICILIOS" && <AddressesTab />}

      </Box>
    );
  }