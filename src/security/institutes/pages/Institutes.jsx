import { Box } from "@mui/material";
import { useState } from "react";
import InstitutesNavTab from "../components/tabs/InstitutesNavTab";
import InstitutesTab from "../components/tabs/InstitutesTab";
import BusinessTab from "../components/tabs/BusinessTab";

const Institutes = () => {

    const [currentRowInInstitutesTab, setCurrentRowInInstitutesTab] = useState(0);

    const [currentTabInPrincipalTab, setCurrentTabInPrincipalTab] = useState("INSTITUTOS");

    //const InstitutosAllData = useSelector((state) => state.institutesReducer);
    return (
        <Box>

            <InstitutesNavTab
                setCurrentRowInInstitutesTab={setCurrentRowInInstitutesTab}
                setCurrentNameTabInPrincipalTab={setCurrentTabInPrincipalTab}
            />

            {currentTabInPrincipalTab == "INSTITUTOS" && <InstitutesTab />}
            {currentTabInPrincipalTab == "NEGOCIOS" && <BusinessTab />}

        </Box>
    );
};

export default Institutes;