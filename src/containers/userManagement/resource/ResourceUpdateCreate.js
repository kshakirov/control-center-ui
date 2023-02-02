import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import { Typography } from "@mui/material";
import PimsMessage  from '../../../views/common/Message';



const guessMethod = (resourceData) => {
    if (resourceData.hasOwnProperty("id")){
        return "put";
    }
    return "post";

};

const guessUrl = (resourceData) => {
    if (resourceData.hasOwnProperty("id")){
        return "/user-management/resources/" + resourceData.id;
    }
    return "/user-management/resources";

};


const generateParameters =(parameterKeys) =>{
    if(parameterKeys && parameterKeys.length > 0){
        let parameters = {};
        parameterKeys.forEach(k => {
            parameters[k] = {
                id: k,
                type: "SEGMENT",
                property: k
            };
        });
        return parameters;

    }
    return {};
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
    
    let resourceData = props.resourceData ;
    let parameterKeys = resourceData.parameterKeys;
    console.log(generateParameters(parameterKeys));
    resourceData.template.parameters = generateParameters(parameterKeys);
    delete resourceData.parameterKeys;
    useEffect(()=>{
	axios[guessMethod(resourceData)](guessUrl(resourceData), resourceData)
	    .then(response => {
		setState(response.data);
                setMessage({successMessage: true});
                setMessageBody(`Reource [${resourceData.name}] Successfully Saved`);
	    })
	    .catch(error =>  {
		console.error("Error:", error);
		setState(error.message);
                setMessage({errorMessage: true});
                setMessageBody(`Resource [${resourceData.name}] Failed To Update, error [${error.message}]`);
	    });},[]);
    return (
	<PimsMessage messageState={message} message={messageBody} />
    );

};

export default GroupUpdateCreate;
