import  { useEffect } from "react";
import  {useState } from "react";
import * as React from 'react';
import { Link } from "react-router-dom";
import axios from 'axios';
import ProductsView from '../../../views/entity/product/Product.js';
import PimsAppBar from '../../.././PimsAppBar.js';
import LinearProgress from '@mui/material/LinearProgress';
import Box from '@mui/material/Box';

export default function PimsGroups(props) {
    const groups = {data: "From Pims Groups"};
    const url = "/entity/products";
    const [state, setState] = useState([[],[]]);
    useEffect(()=>{
	axios.post(url, {})
	    .then(res => {
                let t = JSON.parse(JSON.stringify(res.data));
                t.timestamp= Date.now();
		setState(t);
                console.log("Start Container");
                console.log(state);
                console.log(t);
                console.log("End Container");
	    }).catch(e => console.log(e));
    },[]);

    if(state.hasOwnProperty("rows")){
        console.log("Has");
        return (
	    <div >
              <PimsAppBar menus = {['Products']}/>
              <ProductsView table={state} breadcrumbs={["Products"]}/>
	    </div>
        );
    }else {
        console.log("Doesn't");
	return  (
          
            <div >
              <PimsAppBar menus = {['Products']}/> 
	      <Box sx={{ width: '100%' }}>
	        <LinearProgress />
	    </Box>
            </div>
          );
      }
}


