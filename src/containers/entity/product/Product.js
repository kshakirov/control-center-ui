import  { useEffect } from "react";
import  {useState } from "react";
import * as React from 'react';
import { Link } from "react-router-dom";
import axios from 'axios';
import ProductsView from '../../../views/entity/product/Product.js';
import PimsAppBar from '../../.././PimsAppBar.js';

export default function PimsGroups(props) {
    const groups = {data: "From Pims Groups"};
    const url = "/user-management/groups";
    const [state, setState] = useState([[],[]]);
    const data = {data: state };
    useEffect(()=>{
	axios.get(url)
	    .then(res => {
		let rows = dataTable;
		setState({rows: rows});
	    }).catch(e => console.log(e));
    },[]);
    return (
	<div >
          <PimsAppBar menus = {['Products']}/>
          <ProductsView columnHeaders= {dataTable.columnHeaders} rows ={dataTable.rows} breadcrumbs={["Products"]} pagination={dataTable.pagination}/>
	</div>
    );
}


const dataTable = {
    columnHeaders: [
        {id: 1, name: "ID", indexed: true, value: null},
        {id: 2, name: "Name", indexed: true, value: null}],
    rows: [
        [{value: 123},{value: "Vadim"}],
         [{value: 124},{value: "Kirill"}]
    ],
    pagination: {page: 0, rowsPerPage: 5, total: 2}
};
