import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import OperationLogView from '../../../views/syncModule/operationLog/operations.js';
import PimsAppBar from '../../.././PimsAppBar.js';


const OperationLogContainer = () => {
    const url = "/sync-module/operation-logs";
    const [state, setState] = useState([[],[]]);
    useEffect(()=>{
	axios.get(url)
	    .then(res => {
		let operationLogData = res.data;
		setState(operationLogData);
                console.log(res.data);
	    }).catch(e => console.log(e));
    },[]);
    return (
        <div >
          <PimsAppBar menus = {['Operations Log', 'Audits']}/>
          <OperationLogView operationLogs ={state}  breadcrumbs={[""]}/>
        </div>
    );
}


export default OperationLogContainer;

