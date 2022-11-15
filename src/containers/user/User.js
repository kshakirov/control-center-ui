import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import UserView from '../../views/user/./User.js';
import PimsAppBar from '../.././PimsAppBar.js';

const createProperties =(properties) => {
    
    if(properties){
	if(!properties.hasOwnProperty('generate_password')){
	    properties.generate_password = false;
	}
	if(!properties.hasOwnProperty('must_change_password')){
	    properties.must_change_password = false;
	}
	if(!properties.hasOwnProperty('send_credentials')){
	    properties.send_credentials = false;
	}
	return properties;
    }else {
	return {
	    generate_password: false,
	    must_change_password: false,
	    send_credentials: false
	};
    };
};


const User = () => {
    let id = (window.location.pathname.split('/')[2]);
    const url = "/user-management/users/"+ id;
    const [state, setState] = useState([[],[]]);
    useEffect(()=>{
	axios.get(url)
	    .then(res => {
		//let viewData = {user: res.data};
		let  viewData = res.data;
		viewData.user.properties = createProperties(viewData.user.properties);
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

export default User;
