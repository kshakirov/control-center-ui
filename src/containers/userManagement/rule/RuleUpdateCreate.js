import { useEffect } from "react";
import * as React from 'react';
import axios from 'axios';
import PimsMessage from '../../../views/common/Message';

const guessMethod = (ruleData) => {
    if (ruleData.hasOwnProperty("id")) {
        return "put";
    }

    return "post";
};

const guessUrl = (ruleData) => {
    if (ruleData.hasOwnProperty("id")) {
        return "/user-management/rules/" + ruleData.id;
    }

    return "/user-management/rules";
};

const RuleUpdateCreate = (props) => {
    const [message, setMessage] = React.useState({});

    const [messageBody, setMessageBody] = React.useState("");

    let {ruleData, updateFlagFun} = props;
    useEffect(() => {
        axios[guessMethod(ruleData)](guessUrl(ruleData), ruleData)
            .then(() => {
                setMessage({ successMessage: true });
                setMessageBody(`Rule [${ruleData.name}] Successfully Saved, Close to Proceed Further`);
            })
            .catch(error => {
                console.error("Error:", error);
                setMessage({ errorMessage: true });
                setMessageBody(`Rule [${ruleData.name}] Failed To Update, error [${error.message}], Close to Tryp Again`);
            });
    }, [ruleData]);
    if(Object.keys(message).length === 1){
        return <PimsMessage messageState={message} message={messageBody} updateFlagFun={updateFlagFun} />;
    }
};

export default RuleUpdateCreate;
