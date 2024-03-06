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
import SingleSelect  from '../common/./SingleSelect';
import SelectOperation from '../../containers/rule/SelectOperation';
import SelectEntityContainer from '../../containers/rule/SelectEntity';
import RuleUpdateCreateContainer from '../../containers/rule/RuleUpdateCreate';
import {getResourceById, getActionFromFilter, getFilterTypeFromFilter, getValueFromFilter, getFilterByFromFilter,createFiltersIfVisibleAndEmpty, removeFiltersIfEmpty, getAttributesOptionsIfAvailableMod} from "./Utils";

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';







export default function NewRule(props){


    const onSaveButton = (data)=>{
        console.log(data);
        removeFiltersIfEmpty(data);
        console.log(data);
        setUpdate(true);
    };

    
    const [update, setUpdate] = React.useState(false);
    const [resourceId, setResourceId] = React.useState('');
    const [resource, setResource] = React.useState([]);
    const [operationsVisible, setOperationsVisible] = React.useState(false);
    const [filterVisible, setFilterVisible] = React.useState(false);

    if(props  && props.ruleData && props.ruleData.rule ){
	let ruleData =  props.ruleData.rule,
	    resources = props.ruleData.resources,
            operations = props.ruleData.operations,
            roles = props.ruleData.roles,
            resourceEntities = props.ruleData.resources,
	    parametersOptions = [
                {
                    "id": "entityTypeId",
                    "name": "entityTypeId"
                }
            ],
            filterByOptions = props.ruleData.filterByOptions | [],
            attributesOptions = props.ruleData.attributeOptions ,
            allData = props.ruleData;
        
        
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
		      <GridItem>
		        <SingleSelect  label ={"Role"}  defaultValue={ruleData.roleId}  menuItems = {roles}  onChange= {(v) => ruleData.roleId = v[0] } label={"Role"} />
	    	      </GridItem>
		    </Grid>

                    <Grid item xs={4}>
		      <GridItem>
		        <SingleSelect  label ={"Resource"}
                                       defaultValue={resourceId}
                                       menuItems = {resources.map(r => r.resource)}
                                       onChange= {(v) => {
                                           setOperationsVisible(false);
                                           setResourceId(v[0]);
                                           setResource(getResourceById(resources, v[0]));
                                           setOperationsVisible(true);
                                       } } label={"Resource"} />
	    	      </GridItem>
	         </Grid>
                    { operationsVisible   &&
                      <Grid item xs={4}>
		        <GridItem>
	                  <SelectOperation
                            resourceId={resourceId}
                            defaultValue={''}
                            onChange={(v)=> {
                                console.log(v);
                                ruleData.operationId = v[0];
                            } } / >
	    	        </GridItem>
		      </Grid>
                    }
                  
                  <Grid item xs={12}>
                    <GridItem>
	              <NameFormControlInput label = {"Name"} defaultValue = {ruleData.name} onChange={(name)=> ruleData.name= name } />
	            </GridItem>
	          </Grid>

                  <Grid item xs={6}>
                    
                    <GridItem>
                      { operationsVisible   && 
	                <SelectEntityContainer setPermission = {(v) => ruleData.allowed = v}
	                                       setAuthorizedByParameter = {(v)=> {
                                                   ruleData.parameterId= v;
                                                   
                                               }}
                                               setParameterValue={(v)=> {
                                                   ruleData.value = v;
                                                   console.log(ruleData.value);
                                                   setFilterVisible(false);
                                               }}
	                                       setType = {(v)=> ruleData.type = v}
                                               defaultValueAuthorizedBy = {ruleData.parameterId}
                                               optionsAuthorizeBy= {resource.parameters}
	                                       defaultValueAllowed={ruleData.allowed} defaultValueType={ruleData.type}
	                                       defaultValueParameterValue={ruleData.value}
	                                       filterVisibleFunction = {()=> setFilterVisible(!filterVisible) }
                                               filterButtonDisabled = { resource.filterByOptions.length == 0}
	                                       resourceEntities = {resourceEntities}
                                               resources={resources}
                                               resourceId ={resourceId}
                        />}
	              </GridItem>
                    
	          </Grid>
           
                  
                  <Grid item xs={6}>
                    <GridItem>
	              { filterVisible && 
                        <FilterSelectGroup
                          action={getActionFromFilter(ruleData.filters)}
                          setActionFunction= {(e)=> ruleData.filters[0].action = e}
                          filterType = {getFilterTypeFromFilter(ruleData.filters)}
                          setFilterTypeFunction = {(e)=> ruleData.filters[0].type = e}
                          attributesOptions = {attributesOptions}
                          attributesOptionsUrl = {getAttributesOptionsIfAvailableMod(ruleData, resource.filters)}
                          setValueFunction = {(v,n) =>  {
                              console.log(v);
                              console.log(n);
                              ruleData.filters[0].value = v;
                              ruleData.filters[0].valueName = n;
                          }}
                          value = {getValueFromFilter(resource.filters)}
                          filterByOptions = {resource.filterByOptions}
                          filterBy = {resource.filters[0].parameterId }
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
