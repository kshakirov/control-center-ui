import * as React from 'react';
import Button from '@mui/material/Button';
import RuleEdit from "../rule/FormSelectGroup"

export default function RuleEditForm(prop) {
    const [filterVisible, setFilterVisible] = React.useState(false);
    if(prop  ){
	let {props} =prop,
            {ruleData} =  props,
	    {resources} = ruleData,
	    {parameters} = ruleData,
            attributesOptions = props.ruleData.attributesOptions ,
            resource = props.ruleData.resource,
            operation = props.ruleData.operation,
            filterByOptions = props.ruleData.filterByOptions,
            defaultValueAuthorizedBy = props.ruleData.rule.parameterId,
            parameterValue = ruleData.rule.value;
        //ruleData.filters = createFiltersIfVisibleAndEmpty(ruleData.filters, filterByOptions);
        ruleData.filters = [];

        return (
        <div>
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
          defaultValueAuthorizedBy = {defaultValueAuthorizedBy}
          optionsAuthorizeBy= {parameters}
	  defaultValueAllowed={ruleData.rule.allowed}
          defaultValueType={ruleData.rule.type}
	  defaultValueParameterValue={parameterValue}
	  filterVisibleFunction = {()=> setFilterVisible(!filterVisible) }
          filterButtonDisabled = { filterByOptions.length === 0}
	  resourceEntities = {resources} />
        <Button onClick={()=>console.log(ruleData.rule)} variant="contained">Save</Button>
        </div>)
    }
    
}
