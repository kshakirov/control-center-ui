import * as React from 'react';
import Button from '@mui/material/Button';
import RuleEdit from "../rule/FormSelectGroup"

export default function RuleEditForm(prop) {
    const [filterVisible, setFilterVisible] = React.useState(false);
    if(prop  ){
	let props =prop.props,
         ruleData =  props.ruleData,
	    resourceEntities = props.ruleData.resources,
	    parametersOptions = props.ruleData.parameters,
            attributesOptions = props.ruleData.attributesOptions ,
            resource = props.ruleData.resource,
            operation = props.ruleData.operation,
            filterByOptions = props.ruleData.filterByOptions,
            defaultValueAuthorizedBy = props.ruleData.rule.parameterId,
            parameterValue = ruleData.rule.parameterId;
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
              ruleData.value = v;
              setFilterVisible(false);
          }}
	  setType = {(v)=> ruleData.rule.type = v}
          defaultValueAuthorizedBy = {defaultValueAuthorizedBy}
          optionsAuthorizeBy= {parametersOptions}
	  defaultValueAllowed={ruleData.rule.allowed}
          defaultValueType={ruleData.rule.type}
	  defaultValueParameterValue={parameterValue}
	  filterVisibleFunction = {()=> setFilterVisible(!filterVisible) }
          filterButtonDisabled = { filterByOptions.length === 0}
	  resourceEntities = {resourceEntities} />
        <Button onClick={()=>console.log(ruleData.rule)} variant="contained">Save</Button>
        </div>)
    }
    
}
