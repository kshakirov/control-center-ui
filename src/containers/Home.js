import  { useEffect } from "react";
import  {useState } from "react";
import * as React from 'react';
import axios from 'axios';
import CssBaseline from '@mui/material/CssBaseline';
import PimsAppBar from '.././PimsAppBar.js';
import Dashboard from '../views/home/Dashboard';

const PimsHome = (input) => {
    
    
    return (
	<div>
	  <PimsAppBar menus = {['Products',  'Users', 'Systems', {name: 'Sync Module', url: "operation-logs"}]}/> 
	  <Dashboard/>
	</div>
    );

};

export default PimsHome;
