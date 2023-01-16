import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import GridMarginItem from "../common/GridMarginItem";
import GridItem from "../common/GridItem";
import { Typography} from '@mui/material';
import ProductCard from "./ProductCard";
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import productImage from "./product.jpg";
import categoryImage from "./category.png";
import attributeImage from "./attribute.png";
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
                    <ProductCard image= {productImage} title={'Products'} url={'users'}/>
                  </GridItem>
                </Grid>
                <Grid item xs={2}>
                  <GridItem>
                    <ProductCard image= {categoryImage} title={'Categories'}  url={'groups'}/>
                  </GridItem>
                </Grid>
                <Grid item xs={2}>
                  <GridItem>
                    <ProductCard image= {attributeImage} title={'Attributes'}  url={'rules'}/>
                  </GridItem>
                </Grid>
                <Grid item xs={6}>
                  <GridItem>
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
