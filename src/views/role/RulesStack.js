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
import { useEffect } from "react";
import axios from 'axios';


const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));


export default function RulesStack(props){
    let {resources, role} = props,
        defaultResourceValue = resources[0].name,
        defaultResourceId = resources[0].id,
        defaultOperations = resources[0].operations;
    const [resourceValue, setResourceValue] = React.useState(defaultResourceValue);
    const [resourceId, setResourceId] = React.useState(defaultResourceId);
    const[operations, setOperations] = React.useState(defaultOperations);
    const[resourceEntities, setResourceEntities] = React.useState(defaultOperations);
    const selectResource  = (event) => {
        let r_name = event.target.value;
	setResourceValue(r_name);
        let r = resources.find(rs => rs.name == r_name);
        let ops = r.operations;
        setOperations(r.operations.map(op => op));
        setResourceId(r.id);
    };

    useEffect(() => {
        axios.get("/user-management/resources/" + resourceId + "/items")
            .then(res => {
                let entities = res.data;
                setOperations(operations.map(
                    op => {
                        op.ruleData.resources = entities;
                        return op;
                    }
                ));
            }).catch(e => {
                console.log(e);
            });
    }, [resourceId]);
    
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
                      <RuleEditForm props = {op} role = {role}/>
                    </AccordionDetails>
                  </Accordion>
              )})}  
            </div>
          </Item>
        </Stack>
    )
}
