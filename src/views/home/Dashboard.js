import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import GridMarginItem from "../common/GridMarginItem";
import GridItem from "../common/GridItem";
import { Typography} from '@mui/material';
import DashboardCard from "./DashboardCard";
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import productImage from "./product.jpg";
import categoryImage from "./category.png";
import attributeImage from "./attribute.png";
//import {    Chart,PieSeries, Title} from '@devexpress/dx-react-chart-material-ui';
import {
  Chart,
    PieSeries,
    Title,
    BarSeries,
    ArgumentAxis,
    ValueAxis
} from '@devexpress/dx-react-chart-material-ui';

import { Animation } from '@devexpress/dx-react-chart';

const data = [
  { argument:'Monday', value:10 },
  { argument:'Tuesday', value:40 },
  { argument:'Wednesday', value:10 },
  { argument:'Thursday', value:20 },
  { argument:'Friday', value:20 },
];


const charData = [
  { year: '1950', population: 2.525 },
  { year: '1960', population: 3.018 },
  { year: '1970', population: 3.682 },
  { year: '1980', population: 4.440 },
  { year: '1990', population: 5.310 },
  { year: '2000', population: 6.127 },
  { year: '2010', population: 6.930 },
];

export default function Dashboard(props){

    return (
        <Box sx={{ flexGrow: 1 }}>
	  <Grid container spacing={1}>
	    <Grid item xs={12}>
	      <GridMarginItem>
	        <Typography variant="h4" gutterBottom>
	          
	        </Typography>
	      </GridMarginItem>
	    </Grid>
            <Grid item xs={1}>
	      <GridMarginItem>
	      </GridMarginItem>
	    </Grid>
            <Grid item xs={10}>
	      <Grid container item spacing={3}>
                <Grid item xs={2}>
                  <GridItem>
                    <DashboardCard image= {productImage} title={'Products'} url={'users'}/>
                  </GridItem>
                </Grid>
                <Grid item xs={2}>
                  <GridItem>
                    <DashboardCard image= {categoryImage} title={'Categories'}  url={'groups'}/>
                  </GridItem>
                </Grid>
                <Grid item xs={2}>
                  <GridItem>
                    <DashboardCard image= {attributeImage} title={'Attributes'}  url={'rules'}/>
                  </GridItem>
                </Grid>
                <Grid item xs={6}>
                  <GridItem>
                  </GridItem>
                </Grid>
                <Grid item xs={6}>
                  <GridItem>
                    <Chart
                      data={data}
                    >
                      <PieSeries valueField="value" argumentField="argument" />
                      <Title text="Studies per day"/>
                    </Chart>
                  </GridItem>
                </Grid>
                <Grid item xs={6}>
                  <GridItem>
                    <Chart
                      data={charData}
                      rotated
                    >
                      <ArgumentAxis />
                      <ValueAxis max={7} />
                      
                      <BarSeries
                        valueField="population"
                        argumentField="year"
                      />
                      <Title text="World population" />
                      <Animation />
                    </Chart>
                  </GridItem>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={1}>
	      <GridMarginItem>
	      </GridMarginItem>
	    </Grid>
          </Grid>
        </Box>
    );
}
