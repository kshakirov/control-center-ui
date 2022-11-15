import  { useEffect } from "react";
import  {useState } from "react";
import * as React from 'react';
import axios from 'axios';
import CssBaseline from '@mui/material/CssBaseline';
import PimsAppBar from '.././PimsAppBar.js';

const PimsHome = (input) => {
    
    
    return (
	<div>
	  <PimsAppBar menus = {['Users', 'Systems']}/> 
	  <div>home</div>
	</div>
    );

};

export default PimsHome;
