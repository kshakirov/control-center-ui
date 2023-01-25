import  { useEffect } from "react";
import  {useState } from "react";
import * as React from 'react';
import { Link } from "react-router-dom";
import axios from 'axios';
import PimsMain from '../../../views/common/simpleList/DataGridWrapper.js';
import PimsAppBar from '../../.././PimsAppBar.js';

export default function PimsGroups(props) {
    const groups = {data: "From Pims Groups"};
    const url = "/user-management/groups";
    const [state, setState] = useState([[],[]]);
    const data = {data: state };
    useEffect(()=>{
	axios.get(url)
	    .then(res => {
		let rows = createTableRows(res.data);
		setState({columns: columns, rows: rows});
	    }).catch(e => console.log(e));
    },[]);
    return (
	<div >
          <PimsAppBar menus = {['Users', 'Groups', 'Roles', 'Resources', "Operations", "Rules"]}/> 
	  <PimsMain data={state}  breadcrumbs={["Groups"]} newUrl = {props.newUrl} newEntity = {props.newEntity}/>
	</div>
    );
}


const columns = [
    { field: 'id', headerName: 'ID', width: 70,
      renderCell: (id) => (
	  <Link to={"/groups/"+id.id}> {id.id}</Link>
      )
    },
    { field: 'name', headerName: 'Name', width: 130 },
    { field: 'deleted', headerName: 'Deleted', width: 130 },
];


function createTableRows(groups){
    return groups.map(group => {
	return {
	    id: group.id,
	    name: group.name,
	};
    });
}
