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
import OperationUpdateCreateContainer from "../../containers/operation/OperationUpdateCreate";
import SingleSelect  from '../common/./SingleSelect';

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';







export default function Operations(props){
    const [update, setUpdate] = React.useState(false);
    const onSaveButton = (data)=>{
        setUpdate(true);
    };

   

    if(props  && props.operationData && props.operationData.operation ){
	let operationData =  props.operationData.operation,
	    resources = props.operationData.resources,
            defaultPatternValue = operationData.patterns.length > 0 ?   operationData.patterns[0].pattern : "";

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
		        {update && <OperationUpdateCreateContainer operationData={operationData}/>}
		      </GridMarginItem>
		    </Grid>
	            <Grid item xs={6}>
                      <GridItem>
                        <SingleSelect  label ={"Resource"}   menuItems = {resources} defaultValue = {operationData.resourceId} onChange= {(v) => operationData.resourceId = v[0]} label={"Resource"} />
	              </GridItem>
	            </Grid>

                    <Grid item xs={6}>
                      <GridItem>
	                <NameFormControlInput label = {"Name"} defaultValue = {operationData.name} onChange={(v)=> operationData.name= v }/>
	              </GridItem>
	            </Grid>
	            
	            <Grid item xs={12}>
                      <GridItem>
	                <NameFormControlInput label = {"Description"} defaultValue = {operationData.description} onChange={(v)=> operationData.description= v }/>
	              </GridItem>
	            </Grid>
	            

	            <Grid item xs={12}>
                      <GridItem>
	                <NameFormControlInput label = {"Method"} defaultValue = {operationData.method} onChange={(v)=> operationData.method= v }/>
	              </GridItem>
	            </Grid>

	            <Grid item xs={12}>
                      <GridItem>
	                <NameFormControlInput label = {"Pattern"} defaultValue = {defaultPatternValue} onChange={(v)=> operationData.patterns = [{pattern: v}] }/>
	              </GridItem>
	            </Grid>
	            
	            <Grid item xs={8}>
                      <GridItem>
	                <Button onClick={()=>onSaveButton(operationData)} variant="contained">Save</Button>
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
