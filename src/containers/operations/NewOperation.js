import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import OperationView from '../../views/operation/./Operation.js';
import PimsAppBar from '../.././PimsAppBar.js';




const NewOperation = () => {
    const url = "/user-management/auth-operations/new";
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
	  <OperationView operationData ={state} breadcrumbs={["Operations", "New"]}/>
        </div>
    );

};

export default NewOperation;
