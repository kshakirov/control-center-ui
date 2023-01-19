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


import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';

const drawerWidth = 240;






export default function Product(props) {
    

    function  changePage(event, newPage) {
        const url = "/user-management/groups";
        console.log("fsdfs");
	axios.get(url)
	    .then(res => {
                setPagination({page: 1, rowsPerPage: 5, total: 100});
                console.log("fsdfs");
                
	    }).catch(e => console.log(e));
        
    };

    
    const [pagination, setPagination] = React.useState(props.pagination);
    const [rows, setRows] = React.useState(props.rows);
    const [columnHeaders, setColumnHeaders] = React.useState( props.columnHeaders);
    


    function   changeRowsPerPage(event)  {
        let nv =  parseInt(event.target.value);
        console.log(nv);
        const url = "/user-management/groups";
	axios.get(url)
	    .then(res => {
                
                setRows([1,2,3,4,5,6,7,8,9,10].map(i => ([{value:1}, {value: "Generated " + i }])));
                
                console.log(nv);
                console.log(pagination);
                setPagination({page: 0, rowsPerPage: nv, total: 100});
                console.log(pagination);
	    }).catch(e => console.log(e));
        ;
    };
    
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
	  <Grid item xs={1}>
            <GridMarginItem/>
          </Grid>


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
	  <Grid item xs={10}>
            <GridItem>
              <TableContainer>
                <Table sx={{ minWidth: 10 }} aria-label="simple table">
                  <TableHead>
                    <TableRow>
                      <TablePagination
                        rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
                        colSpan={3}
                        count={pagination.total}
                        rowsPerPage={pagination.rowsPerPage}
                        page={pagination.page}
                        SelectProps={{
                            inputProps: {
                                'aria-label': 'rows per page',
                            },
                            native: true,
                        }}
                        onPageChange={changePage}
                        onRowsPerPageChange={changeRowsPerPage}
                      />
                    </TableRow>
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
                  <TableFooter>
                    <TableRow>
                      <TablePagination
                        rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
                        colSpan={3}
                        count={pagination.total}
                        rowsPerPage={pagination.rowsPerPage}
                        page={pagination.page}
                        SelectProps={{
                            inputProps: {
                                'aria-label': 'rows per page',
                            },
                            native: true,
                        }}
                        onPageChange={changePage}
                        onRowsPerPageChange={changeRowsPerPage}
                      />
                    </TableRow>
                  </TableFooter>
                </Table>
              </TableContainer>


            </GridItem>
	  </Grid>
	  <Grid item xs={1}></Grid>
          <GridMarginItem/>
          
	</Grid>
    );
}


function getProducts(props){

}
