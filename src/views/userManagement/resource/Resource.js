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
import DeletedCheckBox from '../../common/./CheckBox';
import Button from '@mui/material/Button';
import NameFormControlInput from '../../common/./FormControlInput';
import MultipleSelectChip from '../../common/./MultiSelect';
import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import GridMarginItem from "../../common/GridMarginItem";
import GridItem from "../../common/GridItem";
import SingleSelect  from '../../common/./SingleSelect';
import ResourceUpdateCreateContainer from "../../../containers/userManagement/resource/ResourceUpdateCreate";
import AddRemoveParameters from './AddRemoveParameters';


import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';





const initParameterKeys = (resourceData) =>{
    if(resourceData.template.hasOwnProperty("parameters") && resourceData.template.parameters  ){
        let keys = Object.keys(resourceData.template.parameters);
        if(keys.length > 0)
            return keys;
        return [""];
    }else {

         return [""];
    }
}

export default function Resource(props){
    const [update, setUpdate] = React.useState(false);
    const [visible, setVisible] = React.useState(true);
    const onSaveButton = (data, ps)=>{
        data.parameterKeys = ps;
        setUpdate(true);
    };
    
    
    if(props  && props.resourceData && props.resourceData.resource ){
	let resourceData =  props.resourceData.resource,
	    operations = props.resourceData.operations,
            systems = props.resourceData.systems,
            parameterKeys = initParameterKeys(resourceData);
        let ins = ["entityTypeId"];
        return (
	    <Box sx={{ flexGrow: 1 }}>
	      <Grid container spacing={4}>
	        <Grid item xs={12}>
	          <GridItem>
	            <Typography variant="h4" gutterBottom>
	              
	            </Typography>
	            <PimsBreadcrumbs breadcrumbs={props.breadcrumbs}/>
	          </GridItem>
	        </Grid>
	        <Grid item xs={2}>
	          <GridMarginItem>
	          </GridMarginItem>
	        </Grid>
                <Grid item xs={8}>
	          <Grid container item spacing={2}>
                    <Grid item xs={12}>
		      <GridMarginItem>
	                {update && <ResourceUpdateCreateContainer resourceData={resourceData} parameterKeys={parameterKeys}/>}
		      </GridMarginItem>
		    </Grid>
                     <Grid item xs={12}>
                      <GridItem>
                        <SingleSelect  label ={"System"}   menuItems = {systems} defaultValue = {resourceData.systemId} onChange= {(v) => resourceData.systemId = v[0]} label={"System"} />
	              </GridItem>
	            </Grid>
                    <Grid item xs={12}>
                      <GridItem>
	                <NameFormControlInput label = {"Name"} defaultValue = {resourceData.name} onChange={(name)=> resourceData.name= name }/>
	              </GridItem>
	            </Grid>
	            
                    <Grid item xs={12}>
                      <GridItem>
	                <NameFormControlInput label = {"Pattern"} defaultValue = {resourceData.template.pattern} onChange={(v)=> resourceData.template.pattern= v }/>
	              </GridItem>
	            </Grid>
                    
	            

	            <Grid item xs={12}>
                      <GridItem><MultipleSelectChip roles = {operations} ids = {resourceData.operationIds} onSelectChange= {(newValue) => resourceData.operationIds = newValue}
                                                 label={"Operations"}
                                                 disabled={true}
                              /></GridItem>
	            </Grid>

                    <Grid item xs={4}>
	              
                      <GridItem>
                        <NameFormControlInput label = {"Description"} defaultValue = {resourceData.description} onChange={(v)=> resourceData.description= v }/>
	              </GridItem>
                      
	            </Grid>

                  

                     <Grid item xs={8}>
	              
                       <GridItem>
                         <AddRemoveParameters parameterKeys={parameterKeys} changeParameterKeysParentFunction={v => {
                             parameterKeys = [... v];
                             console.log("changed");
                             console.log(parameterKeys);
                                                                                                                    }}/>
	              </GridItem>
                      
	            </Grid>

                    
	            <Grid item xs={8}>
                      <GridItem>
	                <Button onClick={()=>onSaveButton(resourceData, parameterKeys)} variant="contained">Save</Button>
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
