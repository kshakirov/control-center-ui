import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import { Typography } from "@mui/material";
import PimsMessage  from '../../views/common/Message';



const guessMethod = (roleData) => {
    if (roleData.hasOwnProperty("id")){
        return "put";
    }
    return "post";

};

const guessUrl = (roleData) => {
    if (roleData.hasOwnProperty("id")){
        return "/user-management/roles/" + roleData.id;
    }
    return "/user-management/roles";

};


const RoleUpdateCreate = (props) => {


    const [message, setMessage] =  React.useState({
	errorMessage: false,
	successMessage:false,
	infoMessage: false,
	warningMessage: false
    });

    const [messageBody, setMessageBody] = React.useState("");

    const [state, setState] = useState([[],[]]);
    
    let roleData = props.roleData ;
    useEffect(()=>{
	axios[guessMethod(roleData)](guessUrl(roleData), roleData)
	    .then(response => {
		setState(response.data);
                setMessage({successMessage: true});
                setMessageBody(`Role [${roleData.name}] Successfully Saved`);
	    })
	    .catch(error =>  {
		console.error("Error:", error);
		setState(error.message);
                setMessage({errorMessage: true});
                setMessageBody(`Role [${roleData.name}] Failed To Update, error [${error.message}]`);
	    });},[]);
    return (
	<PimsMessage messageState={message} message={messageBody} />
    );

};

export default RoleUpdateCreate;
