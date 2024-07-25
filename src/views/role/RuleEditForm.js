import * as React from 'react';
import Button from '@mui/material/Button';
import RuleEdit from "../rule/FormSelectGroup"
import {is_empty_rule, create_rule} from './roleUtils'
import RuleUpdateCreateContainer  from "../../containers/rule/RuleUpdateCreate";

export default function RuleEditForm(prop) {
    const [filterVisible, setFilterVisible] = React.useState(true);
    const [newRule, setNewRule] = React.useState(is_empty_rule(prop));
    const [update, setUpdate] = React.useState(false);
    function updateRule(){
        setUpdate(true);
    }

    function createRule(e, ruleData)
    {
        create_rule(ruleData);
        console.log(ruleData);
        setUpdate(true);
    }
    
    if(prop  ){
	let {props} =prop,
            {ruleData} =  props,
	    {resources} = ruleData,
	    {parameters} = ruleData,
            {attributesOptions} = ruleData,
            {resource} = ruleData,
            {operation} = ruleData,
            {filterByOptions } = ruleData,
            {parameterId} = ruleData.rule,
            {value} = ruleData.rule;
        //ruleData.filters = createFiltersIfVisibleAndEmpty(ruleData.filters, filterByOptions);
        ruleData.filters = [];
        //setNewRule();
        

        return (
            <div>
          {update && <RuleUpdateCreateContainer ruleData={ruleData.rule}/>}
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
          defaultValueAuthorizedBy = {parameterId}
          optionsAuthorizeBy= {parameters}
	  defaultValueAllowed={ruleData.rule.allowed}
          defaultValueType={ruleData.rule.type}
	  defaultValueParameterValue={value}
	  filterVisibleFunction = {()=> setFilterVisible(!filterVisible) }
          filterButtonDisabled = { filterByOptions.length === 0}
	  resourceEntities = {resources} />
          {newRule &&
           <Button onClick={(e)=>createRule(e, ruleData)} variant="contained">Create</Button>}
           {!newRule &&
            <Button onClick={updateRule}  variant="contained">Update</Button>}
        </div>)
    }
    
}
