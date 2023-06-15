import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from "react-router-dom";
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

export default function PimsBreadcrumbs(props){
    if(props.breadcrumbs){
       // console.log(props.breadcrumbs);
        return (
	    <Breadcrumbs aria-label="breadcrumb" sx={{
		"& ol": {
		    justifyContent: "center",
		    margin: "auto"
		}
	    }}>
              {
                  props.breadcrumbs.length==1  &&
                  <Link underline="hover" key={props.breadcrumbs[0]} color="inherit" to={"/" + props.breadcrumbs[0].toLowerCase()}> {props.breadcrumbs[0]} </Link> 
              }

                {
                    props.breadcrumbs.length==2  &&
                    <Link  key={props.breadcrumbs[0]} color="inherit" to={"/" + props.breadcrumbs[0].toLowerCase()}> {props.breadcrumbs[0]}  / {props.breadcrumbs[1]} </Link> 
              }
	      {/* {breadcrumbs.map((item )=> <Link underline="hover" key={item} color="inherit" to={item.toLowerCase()}> {item} </Link> )} */}
              
	    </Breadcrumbs>
        );}
};



