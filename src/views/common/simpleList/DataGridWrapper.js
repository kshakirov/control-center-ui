import * as React from 'react';
import Grid from '@mui/material/Grid'; // Grid version 1
import PimsDataGrid from './DataGrid.js';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from "react-router-dom";
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import PimsBreadcrumbs from "../Breadcrumbs.js";
import { Button } from "@mui/material";
import GridItem from "../GridItem";
import GridMarginItem from "../GridMarginItem";
const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));


const handleNew = () =>{};


export default function PimsDataGridWrapper(props) {
    let newUrl = props.newUrl,
        newEntity = props.newEntity;
    return (
	
	<Grid container 		    alignItems="center"  spacing={0}>
	  <Grid 	alignItems="center" item  xs={2}>
            <GridMarginItem/>
          </Grid>
	  <Grid item xs={8}>
	    <GridItem>
	      <PimsBreadcrumbs breadcrumbs={props.breadcrumbs}/>
	    </GridItem>
	  </Grid>
	  <Grid item xs={2}>
            <GridMarginItem/>
          </Grid>

          <Grid item xs={2}>
            <GridMarginItem/>
          </Grid>
          <Grid item xs={2}>
            <GridItem>
              <Button   component={Link}   variant="contained" color="primary" to={`/${newUrl}`} fullWidth>{`NEW ${newEntity}`} </Button>
            </GridItem>
          </Grid>
          <Grid item xs={8}>
            <GridMarginItem/>
          </Grid>

          <Grid item xs={2}><GridMarginItem/></Grid>
	  <Grid item xs={8}>
            <GridItem>
	      <PimsDataGrid props={props.data}/>
            </GridItem>
	  </Grid>
	  <Grid item xs={2}></Grid>
          <GridMarginItem/>
          
	</Grid>
    );
}
