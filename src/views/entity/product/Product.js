import * as React from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from "react-router-dom";
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import { Button } from "@mui/material";
import GridMarginItem from "../../common/GridMarginItem";
import GridItem from "../../common/GridItem";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));


const handleNew = () =>{};


export default function Product(props) {
    let newUrl = props.newUrl,
        newEntity = props.newEntity,
        columnHeaders = props.columnHeaders,
        rows = props.rows,
        pagination = props.pagination;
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

         

          <Grid item xs={2}><GridMarginItem/></Grid>
	  <Grid item xs={8}>
            <GridItem>
              <TableContainer>
                <Table sx={{ minWidth: 10 }} aria-label="simple table">
                  <TableHead>
                    <TableRow>
                      {columnHeaders.map((c) => {
                          return   <TableCell align="left" key={c.id}>{c.name}</TableCell>  ;
                      }
                                        )}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {rows.map((row) => {
                        return    <TableRow >
                                    {row.map((r) => {
                                        return <TableCell align="left">{r.value}</TableCell>;
                                    })}
                                  </TableRow>;
                    })}
                  </TableBody>
                </Table>
              </TableContainer>


            </GridItem>
	  </Grid>
	  <Grid item xs={2}></Grid>
          <GridMarginItem/>
          
	</Grid>
    );
}
