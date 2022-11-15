import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import { Typography } from "@mui/material";
import PimsMessage  from '../../views/common/Message';



const guessMethod = (userData) => {
    if (userData.hasOwnProperty("id")){
        return "put";
    }
    return "post";

};

const guessUrl = (userData) => {
    if (userData.hasOwnProperty("id")){
        return "/user-management/users/" + userData.id;
    }
    return "/user-management/users";

};


const UserUpdate = (props) => {


    const [message, setMessage] =  React.useState({
	errorMessage: false,
	successMessage:false,
	infoMessage: false,
	warningMessage: false
    });

    const [messageBody, setMessageBody] = React.useState("");

    const [state, setState] = useState([[],[]]);
    
    let userData = props.userData ;
    useEffect(()=>{
	axios[guessMethod(userData)](guessUrl(userData), userData)
	    .then(response => {
		setState(response.data);
                setMessage({successMessage: true});
                setMessageBody(`User [${userData.login}] Successfully Updated`);
	    })
	    .catch(error =>  {
		console.error("Error:", error);
		setState(error.message);
                setMessage({errorMessage: true});
                setMessageBody(`User [${userData.login}] Failed To Update, error [${state}]`);
	    });},[]);
    return (
	<PimsMessage messageState={message} message={messageBody} />
    );

};

export default UserUpdate;
