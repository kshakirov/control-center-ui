import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import ResourceView from '../../../views/userManagement/resource/./Resource.js';
import PimsAppBar from '../../.././PimsAppBar.js';

const addParameters = () =>{
    return {
        parameters: {
        }
    };
};

const addOperations = () =>{return [];};

const NewResource = () => {
    const url = "/user-management/resources/new";
    const [state, setState] = useState([[],[]]);
    useEffect(()=>{
	axios.get(url)
	    .then(res => {
		let  viewData = res.data;
                viewData.resource.template = addParameters();
                viewData.operations = addOperations();
		setState(viewData);
	    }).catch(e => console.log(e));
    },[]);
    return (
        <div >
          <PimsAppBar menus = {['Users', 'Groups', 'Roles', 'Resources', "Operations", "Rules"]}/> 
	  <ResourceView resourceData ={state} breadcrumbs={["Resources", "New"]}/>
        </div>
    );

};

export default NewResource;
