import { Box, Tabs, Tab } from "@mui/material";
import React, { useState } from "react";
const InstitutesTabs = ["Institutos"];

const InstitutesNavTab = ({currentRowInInstitutesTab, setCurrentNameTabInPrincipalTab}) => {
    const [currenTabIndex, setCurrentTabIndex] = useState(0);
    const handleChange = (e) => {
        
        console.log("entro al handleChange", e.target.innerText.toUpperCase());
        
        setCurrentNameTabInPrincipalTab(e.target.innerText.toUpperCase());
        setCurrentTabIndex(0);
    };

    return (
        <Box sx={{ border: (theme) => `2px solid ${theme.palette.divider}`, mx: 1, padding: 0.5 }}>
            <Tabs
                value={currenTabIndex}
                variant={"fullWidth"}
                onChange={handleChange}
                aria-label="icon tabs example"
                textColor="primary"
            >
                {InstitutesTabs.map((tab) => {
                    return <Tab key={tab} label={tab} disabled ={currentRowInInstitutesTab === null}/>;
                })}
            </Tabs>
        </Box>
    );
};
export default InstitutesNavTab;