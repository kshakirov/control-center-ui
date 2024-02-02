import * as React from 'react';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { Link } from "react-router-dom"
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';
import LinearProgress from '@mui/material/LinearProgress';
import Box from '@mui/material/Box';



export default function PimsDataGrid(props, breadcrumbs) {
    
    if (props.props && props.props.columns){
	return (
		<div style={{ height: 1000, width: '100%' }}>
		<DataGrid
            rows={props.props.rows}
            columns={props.props.columns}
	   		autoHeight
			initialState={{
				pagination: {
				  	paginationModel: {
						pageSize: 10, 
						page: 0
					},
				},
			}}
            pageSizeOptions={[10, 25, 50]}
	    	slots={{ Toolbar: GridToolbar }}
		/>
		</div>
	);
    }else{
	return (
		<Box sx={{ width: '100%' }}>
		<LinearProgress />
		</Box>
	);
    }
}
