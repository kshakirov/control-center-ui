import React, { useReducer } from "react";
import { Button, Icon, TextField, Paper, Typography } from "@mui/material";
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import { styled } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import axios from 'axios';
import MultipleSelectChip from '../common/./MultiSelect';
import PimsSingleSelect  from '../common/./SingleSelect';
import PimsFormControlInput from '../common/./FormControlInput';
import PimsCheckBox from '../common/./CheckBox';
import PimsBreadcrumbs from "../common/Breadcrumbs.js";
import GridMarginItem from "../common/GridMarginItem";
import GridItem from "../common/GridItem";
import UserUpdateCreateContainer from "../../containers/user/UserUpdateCreate";


import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';


export default function UserView(props) {
  
    const [update, setUpdate] = React.useState(false);
    const [passwordDisabled, setPasswordDisabled] = React.useState(true);
    
    const handleSubmit = (evt, userData) => {
	evt.preventDefault();
	setUpdate(true);
    };

    
    if (props && props.viewData && props.viewData.user){
	let userData = props.viewData.user;
	let authSystems = props.viewData.authSystems;
	let roles = props.viewData.roles;
	let groups = props.viewData.groups;
        let defaultAuthSystem = userData.authSystemIds.length > 0 ? userData.authSystemIds[0] : '';
	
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
		        {update && <UserUpdateCreateContainer userData={userData}/>}
		      </GridMarginItem>
		    </Grid>

		    <Grid item xs={4}>
		      <GridItem>
		        <PimsFormControlInput label = {"Login"} defaultValue = {userData.login} onChange={(login)=> userData.login= login } helper={"Thist must be unique"}/>
		      </GridItem>
		    </Grid>
                    
		    <Grid item xs={8}>
		      <GridItem>
		        <PimsSingleSelect  label ={"Auth Systems"}   menuItems = {authSystems} defaultValue = {defaultAuthSystem} onChange= {(v) => userData.authSystemIds = v} label={"Auth System"} />
	    	      </GridItem>
		    </Grid>

		    <Grid item xs={4}>
		      <GridItem>
		        <PimsFormControlInput label = {"FirstName"} defaultValue = {userData.firstname} onChange={(name)=> userData.firstname= name }/>
		      </GridItem>
		    </Grid>
	            
		    <Grid item xs={8}>
		      <GridItem>
		        <MultipleSelectChip roles = {roles} ids = {userData.roleIds} onSelectChange= {(newValue) => userData.roleIds = newValue} label={"Roles"}  />
	    	      </GridItem>
		    </Grid>	

		    <Grid item xs={4}>
		      <GridItem>
		        <PimsFormControlInput label = {"LastName"} defaultValue = {userData.lastname} onChange={(v)=> userData.lastname= v }/>
		      </GridItem>
		    </Grid>

		    <Grid item xs={8}>
		      <GridItem>
		        <MultipleSelectChip roles = {groups} ids = {userData.groupIds} onSelectChange= {(newValue) => userData.groupIds = newValue}  label={"Groups"} />
		      </GridItem>
		    </Grid>

		    <Grid item xs={4}>
		      <GridItem>
		        <PimsFormControlInput label = {"Email"} defaultValue = {userData.email} onChange={(v)=> userData.email= v } type={"email"}/>
		      </GridItem>
		    </Grid>


		    <Grid item xs={8} align-content="center">
		      <GridItem align-content="center">
		        <PimsCheckBox label={"Deleted"} defaultValue={userData.deleted} onChange={(v) => userData.deleted = v}/>
		        <PimsCheckBox label={"Admin"} defaultValue={userData.admin} onChange={(v) => userData.admin = v}/>
	    	      </GridItem>
		    </Grid>

		    <Grid item xs={4}>
                      {passwordDisabled &&
		      <GridItem>
	                <PimsFormControlInput label = {"Password"} defaultValue = {userData.password} onChange={(v)=> userData.password= v }  type={"password"}  />
		      </GridItem>
                      }
                       {passwordDisabled &&
                      <GridItem>
		        <PimsFormControlInput label = {"Password Confirmation"} defaultValue = {userData.confirmation} onChange={(v)=> userData.confirmation= v } type={"password"}  />
		      </GridItem> }
		    </Grid>

		    <Grid item xs={8} align-content="center">
		      <GridItem align-content="center">
		        <PimsCheckBox label={"Generate Password"} defaultValue={false} onChange={(v) =>
                                                                                                {
                                                                                                    userData.properties.generate_password = v;
                                                                                                    setPasswordDisabled(!v);
                                                                                                }}
                        />
		        <PimsCheckBox label={"Must Change Password At Next Logon"} defaultValue={userData.properties.must_change_password}  onChange={(v) =>  userData.properties.must_change_password = v }/>
		        <PimsCheckBox label={"Send Data To User"} defaultValue={userData.properties.send_credentials} onChange={(v) => userData.properties.send_credentials = v}/>
	    	      </GridItem>
		    </Grid>
	            
	    	    

		    <Grid item xs={12}>
		      <GridItem>
		        <Button type="submit" variant="contained" color="primary" onClick={(e)=> handleSubmit(e, userData)}>Save </Button>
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
	    
	    
            
        );} else return (
	    <Box sx={{ width: '100%' }}>
	      <LinearProgress />
	    </Box>
        );
    
}
