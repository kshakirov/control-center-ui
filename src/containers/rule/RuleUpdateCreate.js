import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import { Typography } from "@mui/material";
import PimsMessage  from '../../views/common/Message';



const guessMethod = (ruleData) => {
    if (ruleData.hasOwnProperty("id")){
        return "put";
    }
    return "post";

};

const guessUrl = (ruleData) => {
    if (ruleData.hasOwnProperty("id")){
        return "/user-management/rules/" + ruleData.id;
    }
    return "/user-management/rules";

};


const RuleUpdateCreate = (props) => {


    const [message, setMessage] =  React.useState({
	errorMessage: false,
	successMessage:false,
	infoMessage: false,
	warningMessage: false
    });

    const [messageBody, setMessageBody] = React.useState("");

    const [state, setState] = useState([[],[]]);
    
    let ruleData = props.ruleData ;
    useEffect(()=>{
	axios[guessMethod(ruleData)](guessUrl(ruleData), ruleData)
	    .then(response => {
		setState(response.data);
                setMessage({successMessage: true});
                setMessageBody(`Rule [${ruleData.name}] Successfully Saved`);
	    })
	    .catch(error =>  {
		console.error("Error:", error);
		setState(error.message);
                setMessage({errorMessage: true});
                setMessageBody(`Rule [${ruleData.name}] Failed To Update, error [${error.message}]`);
	    });},[]);
    return (
	<PimsMessage messageState={message} message={messageBody} />
    );

};

export default RuleUpdateCreate;
