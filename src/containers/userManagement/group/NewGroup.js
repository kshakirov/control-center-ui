import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import GroupView from '../../../views/userManagement/group/./Group.js';
import PimsAppBar from '../../.././PimsAppBar.js';




const NewGroup = () => {
    let id = (window.location.pathname.split('/')[2]);
    const url = "/user-management/groups/new";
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
	  <GroupView groupData ={state} breadcrumbs={["Groups", "New"]}/>
	</div>
    );

};

export default NewGroup;
