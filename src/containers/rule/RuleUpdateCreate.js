import { useEffect } from "react";
import * as React from 'react';
import axios from 'axios';
import PimsMessage from '../../views/common/Message';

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
    const [message, setMessage] = React.useState({
        errorMessage: false,
        successMessage: false,
        infoMessage: false,
        warningMessage: false
    });

    const [messageBody, setMessageBody] = React.useState("");

    let ruleData = props.ruleData;
    useEffect(() => {
        axios[guessMethod(ruleData)](guessUrl(ruleData), ruleData)
            .then(() => {
                setMessage({ successMessage: true });
                setMessageBody(`Rule [${ruleData.name}] Successfully Saved`);
            })
            .catch(error => {
                console.error("Error:", error);
                setMessage({ errorMessage: true });
                setMessageBody(`Rule [${ruleData.name}] Failed To Update, error [${error.message}]`);
            });
    }, [ruleData]);

    return <PimsMessage messageState={message} message={messageBody} />;
};

export default RuleUpdateCreate;
