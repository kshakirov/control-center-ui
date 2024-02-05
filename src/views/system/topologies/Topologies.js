import * as React from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { Typography} from '@mui/material';
import LinearProgress from '@mui/material/LinearProgress';
import GridMarginItem from "../../common/GridMarginItem";
import GridItem from "../../common/GridItem";
import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import TopologiesTable from "./Table.js";

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

export default function Topologies(props){
    if(props  && props.topologiesData && props.topologiesData.length > 2 ){
	let topologiesData =  props.topologiesData;
        console.log(topologiesData);
        return (
	    <Box sx={{ flexGrow: 1 }}>
	      <Grid container spacing={1}>
	        <Grid item xs={12}>
	          <GridItem>
	            <Typography variant="h4" gutterBottom>
	              
	            </Typography>
	            <PimsBreadcrumbs breadcrumbs={props.breadcrumbs}/>
	          </GridItem>
	        </Grid>

                
	        <Grid item xs={2}>
	          <GridMarginItem>
	            <Typography variant="h6" gutterBottom>
	            </Typography>
	          </GridMarginItem>
	        </Grid>
                <Grid item xs={8}>
                  <GridItem>
                    <TopologiesTable data={topologiesData}/>
                  </GridItem>
	        </Grid>
                <Grid item xs={2}>
	  	  <GridMarginItem>
		    <Typography variant="h6" gutterBottom>
	            </Typography>
		  </GridMarginItem>
	        </Grid>

	        
	      </Grid>
	    </Box>

	    
        );
    }else {
	return  (
	    <Box sx={{ width: '100%' }}>
	      <LinearProgress />
	    </Box>
        );
    }
    
};
