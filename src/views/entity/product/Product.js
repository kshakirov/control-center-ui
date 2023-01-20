import * as React from 'react';
import  { useEffect } from "react";
import  {useState } from "react";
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
import TableFooter from '@mui/material/TableFooter';
import TablePagination from '@mui/material/TablePagination';
import axios from 'axios';
import ColumnControl from './ColumnControl';
import Pagination from './Pagination';
import LinearProgress from '@mui/material/LinearProgress';
import Box from '@mui/material/Box';


function ch(c){
    if (!c.hasOwnProperty("rows")){
        console.log(c);
        console.log("from ch");
        return c;
    }else {
        
        let n =  JSON.parse(JSON.stringify(c));
        n.timestamp = Date.now();
        return n;
    }
}

export default function Product(props) {
    console.log(props);
    const [table, setTable] = React.useState(props.table);
    // const [pagination, setPagination] = React.useState(props.pagination);
    // const [rows, setRows] = React.useState( props.rows ? props.rows.map(c => c) : [] );
    // const [columnHeaders, setColumnHeaders] = React.useState(props.columnHeaders ? props.columnHeaders.map(c => c) : []);

    
 
       
        console.log(props);
        //console.log(columnHeaders);
//        setTable(props.table);
        console.log(table);
    return (
	
	<Grid container 		    alignItems="center"  spacing={2}>
	  <Grid 	alignItems="center" item  xs={1}>
            <GridMarginItem/>
          </Grid>
	  <Grid item xs={10}>
	    <GridItem>
	      <PimsBreadcrumbs breadcrumbs={props.breadcrumbs}/>
	    </GridItem>
	  </Grid>
	  <Grid item xs={1}>и
            <GridMarginItem/>
          </Grid>

       {/* Controls */}
          <Grid item xs={1}>
            <GridMarginItem/>
          </Grid>
          <Grid item xs={1}>
            <GridItem>
              Search
	    </GridItem>
          </Grid>

          <Grid item xs={1}>
            <GridItem>
              Clear
	    </GridItem>
          </Grid>

          <Grid item xs={1}>
            <GridItem>
              CSV
	    </GridItem>
          </Grid>
          <Grid 	alignItems="center" item  xs={3}>
            <GridMarginItem/>
          </Grid>
	  <Grid item xs={1}>
	    <GridItem>
              Add Column
	    </GridItem>
	  </Grid>

          <Grid item xs={1}>
            <GridItem>
              Open Saved View
	    </GridItem>
          </Grid>
          <Grid item xs={1}>
            <GridItem>
              Save View
	    </GridItem>
          </Grid>
          <Grid item xs={1}>
            <GridItem>
              Create Product
	    </GridItem>
          </Grid>
          <Grid item xs={1}>
            <GridMarginItem/>
          </Grid>
          <Grid item xs={1}>
            <GridMarginItem/>
          </Grid>

          {/* TABLE */}

          <Grid item xs={10}>
            <GridItem>
              <TableContainer>
                <Table sx={{ minWidth: 10 }} aria-label="simple table">
                  <TableHead>
                    <TableRow>
                      <Pagination table={table} setTableFunc={setTable} /> 
                    </TableRow>
                    <TableRow>
                      {table.columnHeaders.map((c) => {
                          return   <TableCell align="left" key={c.id}>{c.name}</TableCell>  ;
                      }
                                        )}
                    </TableRow>
                    <TableRow>
                      {table.columnHeaders.map((c) => {
                          return   <TableCell align="center" key={c.id.toString() +"_search"}><ColumnControl id={c.id} setTableFunc={setTable} table = {table}/></TableCell>  ;
                      }
                                        )}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {table.rows.map((row) => {
                        return    <TableRow >
                                    {row.map((r) => {
                                        return <TableCell align="left">{r.value}</TableCell>;
                                    })}
                                  </TableRow>;
                    })}
                  </TableBody>
                  {/* <TableFooter> */}
                  {/*   <Pagination pagination={pagination} setRowsFunc={setRows} setPaginationFunc={setPagination} /> */}
                  {/* </TableFooter> */}
                </Table>
              </TableContainer>


            </GridItem>
	  </Grid>
	  <Grid item xs={1}></Grid>
          <GridMarginItem/>
          
	</Grid>
    );
     
}

