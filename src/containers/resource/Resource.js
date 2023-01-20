import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import ResourceView from '../../views/resource/./Resource.js';
import PimsAppBar from '../.././PimsAppBar.js';
import LinearProgress from '@mui/material/LinearProgress';
import Box from '@mui/material/Box';

const Resource = () => {
    let id = (window.location.pathname.split('/')[2]);
    const url = "/user-management/resources/"+ id;
    const [state, setState] = useState([[],[]]);
    useEffect(()=>{
	axios.get(url)
	    .then(res => {
		let resourceData = res.data;
		setState(resourceData);
	    }).catch(e => console.log(e));
    },[]);
    if(state.hasOwnProperty("rows")){
        console.log("Has");
        return (
            <div >
              <PimsAppBar menus = {['Users', 'Groups', 'Roles', 'Resources', "Operations", "Rules"]}/> 
	      <ResourceView resourceData ={state}  breadcrumbs={["Resources", id]}/>
            </div>
        );
    }else {
        console.log("Doesn't");
	return  (
          
            <div >
              <PimsAppBar menus = {['Users', 'Groups', 'Roles', 'Resources', "Operations", "Rules"]}/> 
	      <Box sx={{ width: '100%' }}>
	        <LinearProgress />
	    </Box>
            </div>
          );
      }

};

export default Resource;
