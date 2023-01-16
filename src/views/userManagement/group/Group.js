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
import GroupUpdateCreateContainer from "../../../containers/userManagement/group/GroupUpdateCreate";

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';


 


export default function Group(props){
    const [update, setUpdate] = React.useState(false);
    const onSaveButton = (data)=>{
        setUpdate(true);
    };


    
    if(props  && props.groupData && props.groupData.group ){
	let groupData =  props.groupData.group;
	let roles = props.groupData.roles;
	let users = props.groupData.users;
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
		        {update && <GroupUpdateCreateContainer groupData={groupData}/>}
		      </GridMarginItem>
		    </Grid>
                    <Grid item xs={4}>
                      <GridItem>
	                <NameFormControlInput label = {"Name"} defaultValue = {groupData.name} onChange={(name)=> groupData.name= name }/>
	              </GridItem>
	            </Grid>
	            <Grid item xs={8}>
                      <GridItem>to the right of the name
	                <MultipleSelectChip roles = {roles} ids = {groupData.roleIds} onSelectChange= {(newValue) => groupData.roleIds = newValue}  label={"Roles"} />
	              </GridItem>
	            </Grid>

	            <Grid item xs={4}>
	              
                      <GridItem>
	                <DeletedCheckBox label={"Deleted"} defaultValue={groupData.deleted} onChange={(newValue) => groupData.deleted = newValue}/>
	              </GridItem>
	            </Grid>

	            <Grid item xs={8}>
                      <GridItem><MultipleSelectChip roles = {users} ids = {groupData.userIds} onSelectChange= {(newValue) => groupData.userIds = newValue}  label={"Users"} /></GridItem>
	            </Grid>
	            
	            <Grid item xs={8}>
                      <GridItem>
	                <Button onClick={()=>onSaveButton(groupData)} variant="contained">Save</Button>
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
