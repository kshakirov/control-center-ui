import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import TopologiesView from '../../../views/system/topologies/Topologies.js';
import PimsAppBar from '../../.././PimsAppBar.js';


const TopologiesContainer = () => {
    const url = "/system/topologies";
    const [state, setState] = useState([[],[]]);
    useEffect(()=>{
	axios.get(url)
	    .then(res => {
		let topologiesData = res.data;
		setState(topologiesData);
	    }).catch(e => console.log(e));
    },[]);
    return (
        <div >
          <PimsAppBar menus = {['Topologies', 'About']}/>
          <TopologiesView topologiesData ={state}  breadcrumbs={["Topologies"]}/>
        </div>
    );
}


export default TopologiesContainer;
