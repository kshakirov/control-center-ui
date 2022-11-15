import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import RoleView from '../../views/role/./Role.js';
import PimsAppBar from '../.././PimsAppBar.js';




const NewRole = () => {
    const url = "/user-management/roles/new";
    const [state, setState] = useState([[],[]]);
    useEffect(()=>{
	axios.get(url)
	    .then(res => {
		let  viewData = res.data;
		setState(viewData);
	    }).catch(e => console.log(e));
    },[]);
    return (
         <div >
           <PimsAppBar menus = {['Users', 'Groups', 'Roles', 'Resources', "Operations", "Rules"]}/> 
	   <RoleView roleData ={state} breadcrumbs={["Roles", "New"]}/>
        </div>
    );

};

export default NewRole;
