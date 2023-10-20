import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { FormControl  , Typography} from '@mui/material';
import FormLabel from '@mui/material/FormLabel';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Checkbox from '@mui/material/Checkbox';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import LinearProgress from '@mui/material/LinearProgress';
import DeletedCheckBox from '../common/./CheckBox';
import Button from '@mui/material/Button';
import NameFormControlInput from '../common/./FormControlInput';
import MultipleSelectChip from '../common/./MultiSelect';
import PimsBreadcrumbs from "../common/Breadcrumbs.js";
import GridMarginItem from "../common/GridMarginItem";
import GridItem from "../common/GridItem";
import RuleSelectEntity from "./FormSelectGroup";
import FilterSelectGroup from "./FilterSelectGroup";
/*not very good provide some utils folder*/
import {getAttributesOptionsIfAvailable} from "../../containers/rule/Rule";
import RuleUpdateCreateContainer from '../../containers/rule/RuleUpdateCreate';

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';




function getActionFromFilter(filters){
    if (filters && filters.length > 0){
        return filters[0].action;
    }
    return "";
}

function getFilterTypeFromFilter(filters){
    if (filters && filters.length > 0){
        return filters[0].type;
    }
    return "";
}

function getValueFromFilter(filters){
    if (filters && filters.length > 0){
        return filters[0].value;
    }
    return "";
}

function getFilterByFromFilter(options){
    if(options && options.length > 0){
        return options[0].id;
    }
    return null;
}

function createFiltersIfVisibleAndEmpty(filters, filterByOptions){
    if(filterByOptions.length > 0 && filters.length ==0){
        return [{
            
            "action": "",
            "type": "",
            "conditions": [],
            "value": "",
            "name": "",
            "parameterId": "",
            "parameterName": "",
            "valueName": ""

        }];
    }
    return filters;
};


export default function Rule(props){

    const onSaveButton = (data)=>{
        console.log(data);
        setUpdate(true);
    };
    
    const [update, setUpdate] = React.useState(false);
    const [edit, setEdit] = React.useState(false);
    const [filterVisible, setFilterVisible] = React.useState(false);
    if(props  && props.ruleData && props.ruleData.rule ){
	let ruleData =  props.ruleData.rule,
	    resourceEntities = props.ruleData.resources,
	    parametersOptions = props.ruleData.parameters,
            attributesOptions = props.ruleData.attributeOptions ,
            resource = props.ruleData.resource,
            operation = props.ruleData.operation,
            filterByOptions = props.ruleData.filterByOptions,
            parameterValue = ruleData.value ? ruleData.value : '',
            allData = props.ruleData;
        ruleData.filters = createFiltersIfVisibleAndEmpty(ruleData.filters, filterByOptions);
        
        return ( 
	    <Box sx={{ flexGrow: 1 }}>
	      <Grid container spacing={1}>
	        <Grid item xs={12}>
	          <GridItem>
	            <Typography variant="h4" gutterBottom>
	              
	            </Typography>
	            <PimsBreadcrumbs breadcrumbs={props.breadcrumbs}/>
	          </GridItem>
	        </Grid>
	        <Grid item xs={2}>
	          <GridMarginItem>
	            <Typography variant="h6" gutterBottom>
	            </Typography>
	          </GridMarginItem>
	        </Grid>
                <Grid item xs={8}>
	          <Grid container item spacing={3}>
                    <Grid item xs={12}>
		      <GridMarginItem>
		        {update && <RuleUpdateCreateContainer ruleData={ruleData}/>}
		      </GridMarginItem>
		    </Grid>
                    <Grid item xs={4}>
	              <GridMarginItem>
	                <Typography variant="h6" gutterBottom>
                          Resource: {resource.name}
	                </Typography>
	              </GridMarginItem>
	            </Grid>

                    <Grid item xs={4}>
                      <GridMarginItem>
	                <Typography variant="h6" gutterBottom>
                          Operation: {operation.name}
	                </Typography>
	              </GridMarginItem>
	            </Grid>


                    <Grid item xs={4}>
                      <GridMarginItem>
	                <Typography variant="h6" gutterBottom>
                          Rule: {ruleData.name}
	                </Typography>
	              </GridMarginItem>
	            </Grid>

                    <Grid item xs={6}>
                      <GridItem>
	                <DeletedCheckBox label={"Edit"} defaultValue={edit} onChange={(newValue) => setEdit(newValue)}/>
	              </GridItem>
	            </Grid>
	            
                    <Grid item xs={6}>
                      <GridItem>
	                <NameFormControlInput label = {"Name"} defaultValue = {ruleData.name} onChange={(name)=> ruleData.name= name } disabled={false}/>
	              </GridItem>
	            </Grid>

	            <Grid item xs={6}>
                      <GridItem>
	                {edit && <RuleSelectEntity setPermission = {(v) => ruleData.allowed = v}
	                                           setAuthorizedByParameter = {(v)=> {
                                                       ruleData.parameterId= v;
                                                       
                                                   }}
                                                   setParameterValue={(v)=> {
                                                       ruleData.value = v;
                                                       setFilterVisible(false);
                                                   }}
	                                           setType = {(v)=> ruleData.type = v} defaultValueAuthorizedBy = {ruleData.parameterId} optionsAuthorizeBy= {parametersOptions}
	                                           defaultValueAllowed={ruleData.allowed} defaultValueType={ruleData.type}
	                                           defaultValueParameterValue={parameterValue}
	                                           filterVisibleFunction = {()=> setFilterVisible(!filterVisible) }
                                                   filterButtonDisabled = { filterByOptions.length == 0}
	                                           resourceEntities = {resourceEntities} />}
	              </GridItem>
	            </Grid>


	            <Grid item xs={6}>
                      <GridItem>
	                {edit && filterVisible && 
                         <FilterSelectGroup
                           action={getActionFromFilter(ruleData.filters)}
                           setActionFunction= {(e)=> ruleData.filters[0].action = e}
                           filterType = {getFilterTypeFromFilter(ruleData.filters)}
                           setFilterTypeFunction = {(e)=> ruleData.filters[0].type = e}
                           attributesOptions = {attributesOptions}
                           attributesOptionsUrl = {getAttributesOptionsIfAvailable(props.ruleData)}
                           setValueFunction = {(v,n) =>  {
                               ruleData.filters[0].value = v;
                               ruleData.filters[0].valueName = n;
                           }}
                           value = {getValueFromFilter(ruleData.filters)}
                           filterByOptions = {filterByOptions}
                           filterBy = {ruleData.filters[0].parameterId }
                           setFilterByFunction= {(v,n)=> {
                               ruleData.filters[0].parameterId = v;
                               ruleData.filters[0].parameterName = n;
                           }}
                         />}
	              </GridItem>
	            </Grid>


	            
	            <Grid item xs={8}>
                      <GridItem>
	                <Button onClick={()=>onSaveButton(ruleData)} variant="contained">Save</Button>
	              </GridItem>
	            </Grid>
                  </Grid>
	        </Grid>
                <Grid item xs={2}>
	  	  <GridMarginItem>
		    <Typography variant="h6" gutterBottom>
	            </Typography>
		  </GridMarginItem>
	        </Grid>

	        
	      </Grid>
	    </Box>

	    
        );
    }else {
	return  (
	    <Box sx={{ width: '100%' }}>
	      <LinearProgress />
	    </Box>
        );
    }
    
};
