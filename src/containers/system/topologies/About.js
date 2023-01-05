import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import AboutView from '../../../views/system/about/./About.js';
import PimsAppBar from '../../.././PimsAppBar.js';



const AboutContainer = () => {
    const url = "/system/about";
    const [state, setState] = useState([[],[]]);
    useEffect(()=>{
	axios.get(url)
	    .then(res => {
		let aboutData = res.data;
                console.log(aboutData);
		setState(aboutData);
	    }).catch(e => console.log(e));
    },[]);
    return (
	<div >
          <PimsAppBar menus = {['Topologies', 'About']}/>
          <AboutView aboutData = {state.releases}/>
        </div>
    );
}


export default AboutContainer;
