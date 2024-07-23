import * as React from 'react';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import RuleEditForm from "./RuleEditForm"

const ruleData = {ruleData:
                      {
                          rule:
                          {
                              "allowed": false, "parametrId": "id", "value": '',  "type": "ALL"
                          },
                          resources: [],
                          resourceEntities: [],
                          filterByOptions: [],
                          optionsAuthorizeBy:[],
                          defaultValueAuthorizedBy: "",
                          parameterId: "id",
                          parameters: []
                      
                      }}

const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));


export default function RulesStack(props){
    let {resources: {resources}} = props,
        defaultResourceValue = resources[0].name,
        defaultOperations = resources[0].operations;
    const [resourceValue, setResourceValue] = React.useState(defaultResourceValue);
    const[operations, setOperations] = React.useState(defaultOperations);
    const selectResource  = (event) => {
        console.log(resources);
	setResourceValue(event.target.value);
        console.log(event.target.value);
        let ops = resources.find(r => r.name == event.target.value).operations;
        console.log(ops);
        setOperations(ops.map(op => op));
    };
    
    return (
        <Stack spacing={2}>
          <Item>
            <FormControl sx={{ p: 1 }} fullWidth>
              <InputLabel id="">Resource</InputLabel>
              <Select
                labelId=""
                id="resource-select"
                fullWidth
                value={resourceValue}
                defaultValue= {defaultResourceValue}
                label="Resource"
                onChange={selectResource}
              > {resources.map((r) => <MenuItem id = {r.id} value={r.name}  key={r.name + "_key"}>{r.name}</MenuItem>)}
              </Select>
              <FormHelperText>Select Resource</FormHelperText>
            </FormControl>
          </Item>
          <Item>
            <div>
              {operations.map((op) =>  {return ( 
                  <Accordion  key={op.id + "_key_a"}>
                <AccordionSummary
                  expandIcon={<ArrowDownwardIcon />}
                  aria-controls="panel1-content"
                  id="panel1-header"
                >   <Typography>{op.name}</Typography>
                                     </AccordionSummary>
                <AccordionDetails>
                  test me
                  <RuleEditForm props = {op}/>
                </AccordionDetails>
              </Accordion>
              )}  )}  
            </div>
          </Item>
        </Stack>
    )
}
