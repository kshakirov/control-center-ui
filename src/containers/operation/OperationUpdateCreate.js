import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import { Typography } from "@mui/material";
import PimsMessage  from '../../views/common/Message';



const guessMethod = (operationData) => {
    if (operationData.hasOwnProperty("id")){
        return "put";
    }
    return "post";

};

const guessUrl = (operationData) => {
    if (operationData.hasOwnProperty("id")){
        return "/user-management/auth-operations/" + operationData.id;
    }
    return "/user-management/auth-operations";

};


const OperationUpdateCreate = (props) => {


    const [message, setMessage] =  React.useState({
	errorMessage: false,
	successMessage:false,
	infoMessage: false,
	warningMessage: false
    });

    const [messageBody, setMessageBody] = React.useState("");

    const [state, setState] = useState([[],[]]);
    
    let operationData = props.operationData ;
    operationData.patterns = _change_empty_object_to_empty_array(operationData.patterns);
    useEffect(()=>{
	axios[guessMethod(operationData)](guessUrl(operationData), operationData)
	    .then(response => {
		setState(response.data);
                setMessage({successMessage: true});
                setMessageBody(`Operation [${operationData.name}] Successfully Saved`);
	    })
	    .catch(error =>  {
		console.error("Error:", error);
		setState(error.message);
                setMessage({errorMessage: true});
                setMessageBody(`Operation  [${operationData.name}] Failed To Update, error [${error.message}]`);
	    });},[]);
    return (
	<PimsMessage messageState={message} message={messageBody} />
    );

};

export default OperationUpdateCreate;



//temporal solution

function _change_empty_object_to_empty_array(patterns){
    if(JSON.stringify(patterns) == "{}"){
        return [] ;
    }
    return patterns;
}
