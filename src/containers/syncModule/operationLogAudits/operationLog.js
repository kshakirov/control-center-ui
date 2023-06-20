import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import OperationLogAuditView from '../../../views/syncModule/operationLogAudits/operations.js';
import PimsAppBar from '../../.././PimsAppBar.js';
import LinearProgress from '@mui/material/LinearProgress';

const OperationLogAudtiContainer = (props) => {
    const url=  props.url ;
    const [flag,setFlag] =  useState([[],[]]);
    const [state, setState] = useState([[],[]]);
    useEffect(()=>{
	axios.post(url, {})
	    .then(res => {
		setState({...res.data});
                console.log("Requested data: " + url);
                setFlag(props.url);
	    }).catch(e => console.log(e));
    },[props.url]);
    if(state.hasOwnProperty('columnHeaders')){
        return (
            <div >
              <PimsAppBar menus = {['OperationsLog', 'Audits']}/>
              <OperationLogAuditView operationLogData ={state}  breadcrumbs={[""] } flag= {flag}/>
            </div>
        )}
    else{
        return (
            <div >
            <PimsAppBar menus = {[{name: 'Operation Logs', url: "operation-logs"}, 'Audits']}/>
              {/* <OperationLogView operationLogs ={state}  breadcrumbs={[""]}/> */}
              <LinearProgress /> 
            </div>
        );
    }
    
}


export default OperationLogAudtiContainer;

