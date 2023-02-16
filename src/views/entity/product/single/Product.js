import * as React from 'react';
import  { useEffect } from "react";
import  {useState } from "react";
import Grid from '@mui/material/Grid';
import GridMarginItem from "../../../common/GridMarginItem";
import PimsBreadcrumbs from "../../../common/Breadcrumbs.js";
import { FormControl  , Typography} from '@mui/material';

export default function Product(props){
    const [entityData, setEntityData] = React.useState(props.entityData);
    console.log(props);

    return (
	<div>
          <Grid container 		    alignItems="center"  spacing={2}>
	  
            <Grid item xs={12}>
	      <GridMarginItem>
                 <Typography variant="h4" gutterBottom>
	        </Typography>
	        <Typography variant="h3" gutterBottom>
	                <PimsBreadcrumbs breadcrumbs={props.breadcrumbs}/>
	        </Typography>
	      
	      </GridMarginItem>
	    </Grid>
            { Object.keys(entityData.entity).map((e) => {
                return            <Grid item xs={12}>
                                    <GridMarginItem elevation={0}>
                                      {e} : {entityData.entity[e].value}
                                    </GridMarginItem>
                                  </Grid>;
        })}
          </Grid>
	</div>
    );
    
}
