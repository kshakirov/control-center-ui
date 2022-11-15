import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import UserView from '../../views/user/./User.js';
import PimsAppBar from '../.././PimsAppBar.js';



const NewUser = () => {
    let id = (window.location.pathname.split('/')[2]);
    const url = "/user-management/users/new";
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
	  <UserView viewData ={state} breadcrumbs={["Users", id]}/>
        </div>
    );

};

export default NewUser;
