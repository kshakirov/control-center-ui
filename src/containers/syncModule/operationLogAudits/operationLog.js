import  { useEffect } from "react";
import  {useState } from "react";
import * as React from 'react';
import axios from 'axios';
import OperationLogAuditView from '../../../views/syncModule/operationLogAudits/operations.js';
import PimsAppBar from '../../.././PimsAppBar.js';
import LinearProgress from '@mui/material/LinearProgress';

const OperationLogAudtiContainer = (props) => {
    const [flag,setFlag] =  useState([[],[]]);
    const [state, setState] = useState([[],[]]);
    useEffect(()=>{
	axios.post(props.url, {})
	    .then(res => {
		setState({...res.data});
                setFlag(props.url);
	    }).catch(e => console.log(e));
    },[props.url]);
    if(state.hasOwnProperty('columnHeaders')){
        return (
            <div >
              <PimsAppBar menus = {['Converters', {name: 'Operation Logs', url: "operation-logs"}, 'Audits']}/>
              <OperationLogAuditView operationLogData ={state}  breadcrumbs={[""] } flag= {flag}/>
            </div>
        )}
    else{
        return (
            <div >
            <PimsAppBar menus = {['Converters', {name: 'Operation Logs', url: "operation-logs"}, 'Audits']}/>
              {/* <OperationLogView operationLogs ={state}  breadcrumbs={[""]}/> */}
              <LinearProgress /> 
            </div>
        );
    }
    
}


export default OperationLogAudtiContainer;

