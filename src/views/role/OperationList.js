import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import RuleEditForm from "./RuleEditForm"

export default function AccordionExpandIcon() {

    const ruleData = {ruleData:
                      {
                          rule:
                          {
                              "allowed": false, "parametrId": "id", "value": null,  "type": null
                          },
                          resources: [],
                          resourceEntities: [],
                          filterByOptions: [],
                          optionsAuthorizeBy:[],
                          defaultValueAuthorizedBy: "",
                          parameterId: "id",
                          parameters: []
                      
                      }}
  return (
    <div>
      <Accordion>
        <AccordionSummary
          expandIcon={<ArrowDownwardIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography>CREATE</Typography>
        </AccordionSummary>
        <AccordionDetails>
          test me
          <RuleEditForm props = {ruleData}/>
        </AccordionDetails>
      </Accordion>
      <Accordion>
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography>DELETE</Typography>
        </AccordionSummary>
        <AccordionDetails>
               <RuleEditForm props = {ruleData}/>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}
