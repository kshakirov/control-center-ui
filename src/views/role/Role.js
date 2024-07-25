import * as React from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { Typography} from '@mui/material';
import LinearProgress from '@mui/material/LinearProgress';
import DeletedCheckBox from '../common/./CheckBox';
import Button from '@mui/material/Button';
import NameFormControlInput from '../common/./FormControlInput';
import MultipleSelectChip from '../common/./MultiSelect';
import PimsBreadcrumbs from "../common/Breadcrumbs.js";
import GridMarginItem from "../common/GridMarginItem";
import GridItem from "../common/GridItem";
import RoleUpdateCreateContainer from "../../containers/role/RoleUpdateCreate";
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';

import RulesStack from "./RulesStack"


import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';




export default function Group(props){
    const [value, setValue] = React.useState('1');
    const [update, setUpdate] = React.useState(false);
    const onSaveButton = (data)=>{
        setUpdate(true);
    };

    const handleTab = (event, newValue) => {
        setValue(newValue);
    };
    if(props  && props.roleData && props.roleData.role ){
	let roleData =  props.roleData.role,
            resources = props.roleData.resources,
	    users = props.roleData.users;
        return (
            
	    <Box sx={{ flexGrow: 1 }}>
              <TabContext value={value}>
                <Box sx={{ p: 2, m: 2,borderBottom: 1, borderColor: 'divider' }}>
                <TabList onChange={handleTab} aria-label="lab API tabs example">
                  <Tab label="Item One" value="1"></Tab>
                  <Tab label="Item 2" value="2"></Tab>
            </TabList>
            </Box>
                <TabPanel value="1">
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
		            {update && <RoleUpdateCreateContainer roleData={roleData}/>}
		          </GridMarginItem>
		        </Grid>
                        <Grid item xs={4}>
                          <GridItem>
	                    <NameFormControlInput label = {"Name"} defaultValue = {roleData.name} onChange={(name)=> roleData.name= name }/>
	                  </GridItem>
	                </Grid>
	                

	                <Grid item xs={4}>
	                  
                          <GridItem>
	                    <DeletedCheckBox label={"Deleted"} defaultValue={roleData.deleted} onChange={(newValue) => roleData.deleted = newValue}/>
	                  </GridItem>
	                </Grid>

	                <Grid item xs={8}>
                          <GridItem><MultipleSelectChip roles = {users} ids = {roleData.userIds} onSelectChange= {(newValue) => roleData.userIds = newValue}  label={"Users"} /></GridItem>
	                </Grid>
	                
	                <Grid item xs={8}>
                          <GridItem>
	                    <Button onClick={()=>onSaveButton(roleData)} variant="contained">Save</Button>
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
                </TabPanel>
                <TabPanel value="2">
                  <RulesStack resources = {resources}/>
                </TabPanel>
              </TabContext>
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
