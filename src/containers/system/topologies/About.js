import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
//import UserView from '../../views/user/./User.js';
import PimsAppBar from '../../.././PimsAppBar.js';


const AboutContainer = () => {
    return (
	<div >
          <PimsAppBar menus = {['Topologies', 'About']}/>
          <div>About</div>
        </div>
    );
}


export default AboutContainer;
