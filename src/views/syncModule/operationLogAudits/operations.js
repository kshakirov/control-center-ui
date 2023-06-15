
import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import GridMarginItem from "../../common/GridMarginItem";
import GridItem from "../../common/GridItem";
import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import { FormControl  , Typography} from '@mui/material';
import LinearProgress from '@mui/material/LinearProgress';
import ColumnControl from "./ColumnControl";
import Clear from '../../entity/product/catalog/./Clear';
import Pagination from '../../entity/product/catalog/./Pagination';
import  { useEffect } from "react";
function createData(name, calories, fat, carbs, protein) {
    return { name, calories, fat, carbs, protein };
}



export default function OperationLog(props) {
    const [table, setTable] = React.useState(props.operationLogData);
    const [loading, setLoading] = React.useState(false);
    useEffect(() => {
        setTable({...props.operationLogData});
        console.log("Changed Flag: " + props.flag);
    }, [props.flag]);
    return (
        <Box sx={{ flexGrow: 1 }}>
          <Grid container spacing={4}>
	    <Grid item xs={12}>
	      <GridItem  elevation={0}>
	        <Typography variant="h4" gutterBottom>
	          
	        </Typography>
	        <PimsBreadcrumbs breadcrumbs={props.breadcrumbs}/>
	      </GridItem>
	    </Grid>
            <Grid item xs={1}>
	      <GridMarginItem  elevation={0}>
	      </GridMarginItem>
	    </Grid>
             <Grid item xs={10}>
	      <GridMarginItem  elevation={0}>
                  { loading && <LinearProgress />
                  }
	      </GridMarginItem>
	     </Grid>
            <Grid item xs={1}>
	      <GridMarginItem  elevation={0}>
	      </GridMarginItem>
	    </Grid>

            <Grid item xs={1}>
	      <GridMarginItem  elevation={0}>
	      </GridMarginItem>
	    </Grid>
            <Grid item xs={1}>
              <GridMarginItem elevation={0}></GridMarginItem>
            </Grid>
            <Grid item xs={1}>
              <GridMarginItem elevation={0}> <Clear table={table} setTableFunc={setTable} setLoadingFunc={setLoading} url={props.flag}/></GridMarginItem>
            </Grid>
            
            <Grid item xs={9}>
              <GridMarginItem elevation={0}></GridMarginItem>
            </Grid>

            
            <Grid item xs={1}>
	      <GridMarginItem>
	      </GridMarginItem>
	    </Grid>
            <Grid item xs={10}>
	      <GridMarginItem>
                <TableContainer component={Paper}>
                  <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                       <TableRow>
                         <Pagination table={table} setTableFunc={setTable} setLoadingFunc = {setLoading}  url={props.flag}/> 
                        </TableRow>
                      <TableRow>
                        {
                            table.columnHeaders.map((h,i) => {
                                return  <TableCell align="center" key={`${h.name}_search_${i}` }>{h.name} <ColumnControl   columnName={h.name}  columnId={h.id} setTableFunc={setTable} table = {table}  setLoadingFunc={setLoading} url={props.flag}  /></TableCell>;
                            })
                        }
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {table.rows.map((row, i) => (
                          <TableRow
                             
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                          >
                            { row.map(cell => {
                                return   <TableCell component="th" scope="row"> {cell.value}</TableCell>;
                            })
                            }
                            {/* <TableCell component="th" scope="row"> {row[0].value}</TableCell> */}
                            {/* <TableCell component="th" scope="row"> {row[1].value}</TableCell> */}
                            {/* <TableCell component="th" scope="row"> {row[2].value}</TableCell> */}
                            {/* <TableCell component="th" scope="row"> {row[3].value}</TableCell> */}
                            {/* <TableCell component="th" scope="row"> {row[4].value}</TableCell> */}
                            {/* <TableCell component="th" scope="row"> {row[5].value}</TableCell> */}
                            {/* <TableCell component="th" scope="row"> {row[6].value}</TableCell> */}
                            {/* <TableCell component="th" scope="row"> {row[7].value}</TableCell> */}
                            {/* <TableCell component="th" scope="row"> {row[8].value}</TableCell> */}
                          </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </GridMarginItem>
	    </Grid>
          </Grid>
        </Box>
    );
}
