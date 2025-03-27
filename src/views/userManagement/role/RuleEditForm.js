import * as React from 'react';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Item from "./StackItem"
import RuleEdit from "../rule/FormSelectGroup"
import {is_empty_rule, create_rule} from './roleUtils'
import RuleUpdateCreateContainer  from "../../../containers/userManagement/rule/RuleUpdateCreate";
import Grid from '@mui/material/Grid';
import GridItem from "../../common/GridItem";
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import EditIcon from '@mui/icons-material/Edit';

export default function RuleEditForm(prop, role) {
    const [filterVisible, setFilterVisible] = React.useState(true);
    const [newRule, setNewRule] = React.useState(is_empty_rule(prop));
    const [update, setUpdate] = React.useState(false);
    function updateRule(){
        setUpdate(true);
    }

    function createRule(e, ruleData, role)
    {
        create_rule(ruleData, role);
        setUpdate(true);
        setNewRule(false);
    }
    
    if(prop  ){
	let {props, role} =prop,
            {ruleData} =  props,
            {resources,parameters, filterByOptions}  = ruleData,
            {parameterId,value} = ruleData.rule;
        //ruleData.filters = createFiltersIfVisibleAndEmpty(ruleData.filters, filterByOptions);
        ruleData.filters = [];

        return (
            <Stack spacing={2}>
              {update && <Item><RuleUpdateCreateContainer ruleData={ruleData.rule} updateFlagFun={()=>{setUpdate(false)}}/></Item>}
              <Item>
                <Grid container spacing={1}>
                  <Grid item xs={6}>
                    <GridItem>
                      <List>
                        <ListItem >
                          <ListItemButton>
                            <ListItemIcon>
                              <EditIcon />
                            </ListItemIcon>
                            <ListItemText >Allow AT Entity</ListItemText>
                          </ListItemButton>
                        </ListItem>
                      </List>
                    </GridItem>
                  </Grid>
	          <Grid item xs={6}>
	            <GridItem>
                      <RuleEdit
                        setPermission = {(v) => ruleData.rule.allowed = v}
	                setAuthorizedByParameter = {(v)=> {
                            ruleData.rule.parameterId= v;
                        }}
                        setParameterValue={(v)=> {
                            ruleData.rule.value = v;
                            setFilterVisible(false);
                        }}
	                setType = {(v)=> ruleData.rule.type = v}
                        defaultValueAuthorizedBy = {parameterId? parameterId : ''}
                        optionsAuthorizeBy= {parameters}
	                defaultValueAllowed={ruleData.rule.allowed}
                        defaultValueType={ruleData.rule.type}
	                defaultValueParameterValue={value? value : ''}
	                filterVisibleFunction = {()=> setFilterVisible(!filterVisible) }
                        filterButtonDisabled = { filterByOptions.length === 0}
	                resourceEntities = {resources} />
                    
                    </GridItem>
                  </Grid>
                </Grid>
              </Item>
              <Item>
                {newRule &&
                 <Button onClick={(e)=>createRule(e, ruleData, role)} variant="contained" disabled={update}>Create</Button>}
                {!newRule &&
                 <Button onClick={updateRule}  variant="contained" disabled={update}>Update</Button>}
            
              </Item>
            </Stack>)
    }
}
