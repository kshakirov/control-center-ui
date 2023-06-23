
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
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import axios from 'axios';
import moment from 'moment';
import styled from "@emotion/styled";

function createData(name, calories, fat, carbs, protein) {
    return { name, calories, fat, carbs, protein };
}

const TableRowStyled = styled(TableRow)`
  &:nth-of-type(odd) {
    background-color: #c4e0f9;
  }
  &:nth-of-type(even) {
    background-color: #77b2e0;
  }
  & > td {
    color: white;
  }
`;


export default function OperationLog(props) {
    const [table, setTable] = React.useState(props.operationLogData);
    const [loading, setLoading] = React.useState(false);
    useEffect(() => {
        setTable({...props.operationLogData});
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
              {/* <GridMarginItem elevation={0}> <Clear table={table} setTableFunc={setTable} setLoadingFunc={setLoading} url={props.flag}/></GridMarginItem> */}
              <GridMarginItem  elevation={0}>
	      </GridMarginItem>
            </Grid>
            
            <Grid item xs={10}>
              <GridMarginItem elevation={0}><RenderSearchCriteria  table={table} setTableFunc={setTable} setLoadingFunc={setLoading} url={props.flag}/></GridMarginItem>
            </Grid>


            <Grid item xs={2}>
              <GridMarginItem elevation={0}></GridMarginItem>
            </Grid>
               <Grid item xs={10}>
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
                                if(h.searchable){
                                    return  <TableCell align="left" key={`${h.name}_search_${i}` }> <ColumnControl   columnName={h.name}  columnId={h.id} setTableFunc={setTable} table = {table}  setLoadingFunc={setLoading} url={props.flag} columnType={h.type}  /></TableCell>;
                                }else{
                                    return <TableCell align="left" key={`${h.name}_search_${i}` }><Typography variant="body1" gutterBottom>
                                                                                                    {h.name.toUpperCase()}
      </Typography></TableCell>;  
                                }
                            })
                        }
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {table.rows.map((row, i) => (
                          <TableRowStyled
                             
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                          >
                            {
                                row.map(cell => {
                                    return   <TableCell component="th" scope="row" align="left"> <RenderCellValue value={cell.value} type={cell.type}/></TableCell>;
                                })
                            }
                          </TableRowStyled>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </GridMarginItem>
	    </Grid>
              <Grid item xs={1}>
	      <GridMarginItem>
	      </GridMarginItem>
	    </Grid>
          </Grid>
        </Box>
    );
}

export function RenderCellValue(props){
    if(props.type.name==='unixtime'){
        let date = moment(props.value).format('YYYY-MM-DD HH:mm:ss');
        let  stillUtc = moment.utc(date).toDate();
        let  local = moment(stillUtc).local().format('YYYY-MM-DD HH:mm:ss');
        return (<Typography variant="body1" gutterBottom>
              {local}
      </Typography>);
    }
    return (<Typography variant="body1" gutterBottom>
              {props.value}
      </Typography>);
}


export function RenderSearchCriteria(props){
    
    const [searchCriteria, setSearchCriteria] = React.useState(collect_search_criteria(props.table).map(h => h));
    useEffect(() => {
        setSearchCriteria(collect_search_criteria(props.table).map(h => h));
    }, [props.table]);
    const handleClick = () => {
  };

    const handleDelete = (e,searchCriterion) => {
        let body = removeSearchCriteriaFromTable(props.table, searchCriterion);
        props.setLoadingFunc(true);
        return axios.post(props.url, body)
	    .then(res => {
                let t = res.data;
                let newTable = {...t};
                props.setTableFunc(newTable);
                props.setLoadingFunc(false);
	    }).catch(e => console.log(e));
        console.info(searchCriterion);
        
  };

  return (
      <Stack direction="row" spacing={1}>
        { searchCriteria.map(s => {
            return  <Chip
                       sx={{
                           "& .MuiChip-label": {
                               color: "black",
                               "font-weight": "bold",
                              
                           },background: "#c4e0f9",
                            hover: {background: "#77b2e0"}
                          
                       }}
                      label= {s.msg}
                      onClick={handleClick}
                      onDelete={e=> handleDelete(e,s)}
                    />
        })
        }
    
    
    </Stack>
  );

    function removeSearchCriteriaFromTable(table, obj_to_remove){
        let t = {...table,rows: []};
        t.pagination.page = 0;
        t.columnHeaders =  table.columnHeaders.map(ch => {
            if (ch.id===obj_to_remove.id){
                delete ch.search;
                return ch;
            }
            return ch;
        });
        return t;
    }
    
    function collect_search_criteria(table){
        return table.columnHeaders.filter(h => h.hasOwnProperty("search")).map(s => {
            if(s.type.name==='enum'){
                let name = resolve_enum_id_2_name(s.search.value, s.type.values);
                return    {msg:`${s.name} ${s.search.operator} ${name}`, id: s.id};
            }
            if(s.type.name==='unixtime'){
                let name = resolve_unixtime_range_to_string(s.search.value);
                return    {msg:`${s.name} ${s.search.operator} ${name}`, id: s.id};
            }           

            return    {msg:`${s.name} ${s.search.operator} ${s.search.value}`, id: s.id};
        });  
    }
    function resolve_enum_id_2_name(id, values){
        let e = values.find(vid => vid.id === id);
        return e.name;
    }
    function resolve_unixtime_range_to_string(value){
        return `${moment(value.from).format('MM/DD/YY')} - ${moment(value.to).format('MM/DD/YY')}`;
    }
}
