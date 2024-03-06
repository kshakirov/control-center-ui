import * as React from 'react';
import  { useEffect } from "react";
import  {useState } from "react";
import Grid from '@mui/material/Grid';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from "react-router-dom";
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import PimsBreadcrumbs from "../../../common/Breadcrumbs.js";
import { Button } from "@mui/material";
import GridMarginItem from "../../../common/GridMarginItem";
import GridItem from "../../../common/GridItem";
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
import Search from './Search';
import Clear from './Clear';
import SelectView from './SelectView';
import AddColumn from './AddColumn';
import SaveView from './SaveView';
import SelectProduct from './SelectProduct';
import OpenInFullIcon from '@mui/icons-material/OpenInFull';
import OpenInBrowserIcon from '@mui/icons-material/OpenInBrowser';
import OpenProduct from './OpenProduct';
import SelectAllProducts from './SelectAllProducts';
import CreateProductWizard from './CreateProductWizard';
import { useNavigate } from 'react-router-dom'; // version 5.2.0

const theme = createTheme({
    typography: {
        
        button: {
            // fontStyle: 'italic',
            fontSize: '0.8rem'
        },
        h6:{
            fontSize: '1.0rem'
        }
    },
});


export default function Product(props) {
    let history = useNavigate();
    const [table, setTable] = React.useState(props.table);
    const [loading, setLoading] = React.useState(false);
    const [currentUserView, setCurrentUserView]=React.useState(props.table.userViews.find(v => v.default)) ;

    const openProduct =(uuid) =>{
        console.log(uuid);
        history("/products/" + uuid);
    };
    
    return (
	<div>
          <ThemeProvider theme={theme}>
	    <Grid container 		    alignItems="center"  spacing={2}>
	      <Grid 	alignItems="center" item  xs={1}>
                <GridMarginItem/>
              </Grid>

	      <Grid item xs={1}>
                <GridMarginItem/>
              </Grid>


              <Grid 	alignItems="center" item  xs={12}>
                <GridMarginItem>
                  { loading && <LinearProgress />
                  }            </GridMarginItem>
              </Grid>    



              
              {/* Controls */}
              <Grid item xs={1}>
                <GridMarginItem/>
              </Grid>
              <Grid item xs={1}>
                <GridMarginItem elevation={0}>
                  <Search table={table} setTableFunc={setTable} setLoadingFunc={setLoading}/>
	        </GridMarginItem>
              </Grid>

              <Grid item xs={1}>
                <GridMarginItem elevation={0}>
                  <Clear table={table} setTableFunc={setTable} setLoadingFunc={setLoading}/>
	        </GridMarginItem>
              </Grid>

             
              <Grid 	alignItems="center" item  xs={3}>
                <GridMarginItem/>
              </Grid>
              <Grid item xs={2}>
                <GridMarginItem elevation={0}>
                  <SelectView table= {table} setTableFunc={setTable} setLoadingFunc={setLoading} setCurrentUserViewFunc={setCurrentUserView} currentUserView={currentUserView}/>
	        </GridMarginItem>
              </Grid>
	      <Grid item xs={1}>
	        <GridMarginItem elevation={0}>
                  <AddColumn table={table} setTableFunc={setTable} setLoadingFunc={setLoading}/>
	        </GridMarginItem>
	      </Grid>

              
              <Grid item xs={1}>
                <GridMarginItem elevation={0}>
                  <SaveView table={table} setLoadingFunc={setLoading} currentUserView={currentUserView} setTableFunc={setTable}/>
	        </GridMarginItem>
              </Grid>

              <Grid item xs={1}>
                <GridMarginItem>
                  <CreateProductWizard table={table} setLoadingFunc={setLoading} currentUserView={currentUserView} setTableFunc={setTable}/>
	        </GridMarginItem>
              </Grid>
              <Grid item xs={1}>
                <GridMarginItem>
	        </GridMarginItem>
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
                          <Pagination table={table} setTableFunc={setTable} setLoadingFunc = {setLoading} /> 
                        </TableRow>
                        <TableRow>
                          <TableCell style={{ width: '2rem' }}><SelectAllProducts/></TableCell>
                          {table.columnHeaders.map((c) => {
                              return   <TableCell align="center" key={c.id.toString() +"_search"}><ColumnControl id={c.id} setTableFunc={setTable} table = {table}  setLoadingFunc={setLoading} name={c.name} /></TableCell>  ;
                          }
                                                  )}
                        </TableRow>
                        <TableRow>
                          <TableCell style={{ width: '2rem' }}/>
                          {table.columnHeaders.map((c) => {
                              return                          <TableCell align="center" key={c.id.toString() +"_search"}>                            <Typography variant="h6">{c.name}</Typography>                                                                                 </TableCell>  ;
                          }
                                                  )}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {table.rows.map((row) => {
                           
                            return <TableRow  hover='true'  >
                                     <TableCell style={{ width: '2rem' }}><SelectProduct/></TableCell>
                                  {row.map((r) => {

                                  return <TableCell align="center" onClick={()=>openProduct(r.uuid)}>{r.value}</TableCell>;
                                                                                                                                                                                                                                 })}
                                                                                                                                                                                                                               </TableRow>;
                        })}
                      </TableBody>
                    </Table>
                  </TableContainer>


                </GridItem>
	      </Grid>
	      <Grid item xs={1}></Grid>
              <GridMarginItem/>
              
	    </Grid>
          </ThemeProvider>
        </div>
    );

    
}




