import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from "react-router-dom"
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

export default function PimsBreadcrumbs(props){
    if(props.breadcrumbs){
        let breadcrumbs = props.breadcrumbs;
        return (
	    <Breadcrumbs aria-label="breadcrumb" sx={{
		"& ol": {
		    justifyContent: "center",
		    margin: "auto"
		}
	    }}>
	      {breadcrumbs.map((item )=> <Link underline="hover" key={item} color="inherit" href="/"> {item} </Link> )}
              
	    </Breadcrumbs>
        );}
};


/* <Link underline="hover" color="inherit" href="/"> MdfdfUI </Link>
  <Link underline="hover" color="inherit"    href="/material-ui/getting-started/installation/">Core</Link>
  <Typography color="text.primary">Breadcrumbs</Typography> */
