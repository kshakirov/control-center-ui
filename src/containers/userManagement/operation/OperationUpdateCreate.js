import { useEffect } from "react";
import * as React from 'react';
import axios from 'axios';
import PimsMessage from '../../../views/common/Message';

const guessMethod = (operationData) => {
    if (operationData.hasOwnProperty("id")) {
        return "put";
    }
    return "post";
};

const guessUrl = (operationData) => {
    if (operationData.hasOwnProperty("id")) {
        return "/user-management/auth-operations/" + operationData.id;
    }
    return "/user-management/auth-operations";
};

const OperationUpdateCreate = (props) => {
    const [message, setMessage] = React.useState({
        errorMessage: false,
        successMessage: false,
        infoMessage: false,
        warningMessage: false
    });

    const [messageBody, setMessageBody] = React.useState("");

    let operationData = props.operationData;
    operationData.patterns = _change_empty_object_to_empty_array(operationData.patterns);

    useEffect(() => {
        axios[guessMethod(operationData)](guessUrl(operationData), operationData)
            .then(() => {
                setMessage({ successMessage: true });
                setMessageBody(`Operation [${operationData.name}] Successfully Saved`);
            })
            .catch(error => {
                console.error("Error:", error);
                setMessage({ errorMessage: true });
                setMessageBody(`Operation  [${operationData.name}] Failed To Update, error [${error.message}]`);
            });
    }, [operationData]);

    return <PimsMessage messageState={message} message={messageBody} />;
};

export default OperationUpdateCreate;

//temporal solution

function _change_empty_object_to_empty_array(patterns) {
    if (JSON.stringify(patterns) === "{}") {
        return [];
    }
    return patterns;
}
