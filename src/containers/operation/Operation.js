import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import OperationView from '../../views/operation/./Operation.js';
import PimsAppBar from '../.././PimsAppBar.js';

const Operation = () => {
    let id = (window.location.pathname.split('/')[2]);
    const url = "/user-management/auth-operations/"+ id;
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
	  <OperationView  operationData ={state} breadcrumbs={["Operations", id]}/>
	</div>
    );

};

export default Operation;
