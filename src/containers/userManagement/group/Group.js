import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import GroupView from '../../../views/userManagement/group/./Group.js';
import PimsAppBar from '../../.././PimsAppBar.js';

const Group = () => {
    let id = (window.location.pathname.split('/')[2]);
    const url = "/user-management/groups/"+ id;
    const [state, setState] = useState([[],[]]);
    useEffect(()=>{
	axios.get(url)
	    .then(res => {
		let groupData = res.data;
		setState(groupData);
	    }).catch(e => console.log(e));
    },[]);
    return (
        <div >
          <PimsAppBar menus = {['Users', 'Groups', 'Roles', 'Resources', "Operations", "Rules"]}/> 
	  <GroupView groupData ={state}  breadcrumbs={["Groups", id]}/>
        </div>
    );

};

export default Group;
