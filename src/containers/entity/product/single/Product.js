import  { useEffect } from "react";
import  {useState } from "react";
import * as React from 'react';
import { Link } from "react-router-dom";
import axios from 'axios';
import ProductView from '../../../../views/entity/product/single/Product.js';
import PimsAppBar from '../../../.././PimsAppBar.js';
import LinearProgress from '@mui/material/LinearProgress';
import Box from '@mui/material/Box';

export default function PimsGroups(props) {
    let id = (window.location.pathname.split('/')[2]);
    const url = "/entity/products/" + id;
    const [state, setState] = useState([[],[]]);
    useEffect(()=>{
	axios.post(url, {})
	    .then(res => {
                let t = JSON.parse(JSON.stringify(res.data));
		setState(t);
	    }).catch(e => console.log(e));
    },[]);

    if(state.hasOwnProperty("entity")){
        return (
	    <div >
              <PimsAppBar menus = {["Single"]}/>
              <ProductView entityData={state}  breadcrumbs={["Products", id]} />
	    </div>
        );
    }else {
	return  (
            <div >
              <PimsAppBar menus = {[]}/> 
	      <Box sx={{ width: '100%' }}>
	        <LinearProgress />
	      </Box>
            </div>
        );
    }
}


