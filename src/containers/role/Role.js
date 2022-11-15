import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import RoleView from '../../views/role/./Role.js';
import PimsAppBar from '../.././PimsAppBar.js';

const Role = () => {
    let id = (window.location.pathname.split('/')[2]);
    const url = "/user-management/roles/"+ id;
    const [state, setState] = useState([[],[]]);
    useEffect(()=>{
	axios.get(url)
	    .then(res => {
		let roleData = res.data;
		setState(roleData);
	    }).catch(e => console.log(e));
    },[]);
    return (
        <div >
          <PimsAppBar menus = {['Users', 'Groups', 'Roles', 'Resources', "Operations", "Rules"]}/> 
	  <RoleView roleData ={state}  breadcrumbs={["Roles", id]}/>
        </div>
    );

};

export default Role;
