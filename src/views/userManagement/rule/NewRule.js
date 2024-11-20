import * as React from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import {  Typography} from '@mui/material';
import LinearProgress from '@mui/material/LinearProgress';
import Button from '@mui/material/Button';
import NameFormControlInput from '../../common/FormControlInput';
import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import GridMarginItem from "../../common/GridMarginItem";
import GridItem from "../../common/GridItem";
import FilterSelectGroup from "./FilterSelectGroup";
/*not very good provide some utils folder*/
import SingleSelect  from '../../common/SingleSelect';
import SelectOperation from '../../../containers/userManagement/rule/SelectOperation';
import SelectEntityContainer from '../../../containers/userManagement/rule/SelectEntity';
import RuleUpdateCreateContainer from '../../../containers/userManagement/rule/RuleUpdateCreate';
import {getResourceById, getActionFromFilter, getFilterTypeFromFilter, getValueFromFilter, removeFiltersIfEmpty, getAttributesOptionsIfAvailableMod} from "./Utils";

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

export default function NewRule(props) {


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
            roles = props.ruleData.roles,
            resourceEntities = props.ruleData.resources,
            attributesOptions = props.ruleData.attributeOptions;
        
        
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
		        <SingleSelect  label ={"Role"}  defaultValue={ruleData.roleId}  menuItems = {roles}  onChange= {v => ruleData.roleId = v } />
	    	      </GridItem>
		    </Grid>

                    <Grid item xs={4}>
		      <GridItem>
		        <SingleSelect  label ={"Resource"}
                                       defaultValue={resourceId}
                                       menuItems = {resources.map(r => r.resource)}
                                       onChange= {v => {
                                           setOperationsVisible(false);
                                           setResourceId(v);
                                           setResource(getResourceById(resources, v));
                                           setOperationsVisible(true);
                                       } } />
	    	      </GridItem>
	         </Grid>
                    { operationsVisible   &&
                      <Grid item xs={4}>
		        <GridItem>
	                  <SelectOperation
                            resourceId={resourceId}
                            defaultValue={''}
                            onChange={v=> {
                                console.log(v);
                                ruleData.operationId = v;
                            } } />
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
                                               filterButtonDisabled = { resource.filterByOptions.length === 0}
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
