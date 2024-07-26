import * as React from 'react';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Item from "./StackItem"
import RuleEdit from "../rule/FormSelectGroup"
import {is_empty_rule, create_rule} from './roleUtils'
import RuleUpdateCreateContainer  from "../../containers/rule/RuleUpdateCreate";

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
            {resources,parameters, attributesOptions, resource, operation, filterByOptions}  = ruleData,
            {parameterId,value} = ruleData.rule;
        //ruleData.filters = createFiltersIfVisibleAndEmpty(ruleData.filters, filterByOptions);
        ruleData.filters = [];

        return (
            <Stack spacing={2}>
              {update && <Item><RuleUpdateCreateContainer ruleData={ruleData.rule} updateFlagFun={()=>{setUpdate(false)}}/></Item>}
              <Item>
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
