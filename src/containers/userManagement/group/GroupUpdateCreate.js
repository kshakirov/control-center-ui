import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import { Typography } from "@mui/material";
import PimsMessage  from '../../../views/common/Message';



const guessMethod = (groupData) => {
    if (groupData.hasOwnProperty("id")){
        return "put";
    }
    return "post";

};

const guessUrl = (groupData) => {
    if (groupData.hasOwnProperty("id")){
        return "/user-management/groups/" + groupData.id;
    }
    return "/user-management/groups";

};


const GroupUpdateCreate = (props) => {


    const [message, setMessage] =  React.useState({
	errorMessage: false,
	successMessage:false,
	infoMessage: false,
	warningMessage: false
    });

    const [messageBody, setMessageBody] = React.useState("");

    const [state, setState] = useState([[],[]]);
    
    let groupData = props.groupData ;
    useEffect(()=>{
	axios[guessMethod(groupData)](guessUrl(groupData), groupData)
	    .then(response => {
		setState(response.data);
                setMessage({successMessage: true});
                setMessageBody(`Group [${groupData.name}] Successfully Saved`);
	    })
	    .catch(error =>  {
		console.error("Error:", error);
		setState(error.message);
                setMessage({errorMessage: true});
                setMessageBody(`Group [${groupData.name}] Failed To Update, error [${error.message}]`);
	    });},[]);
    return (
	<PimsMessage messageState={message} message={messageBody} />
    );

};

export default GroupUpdateCreate;
