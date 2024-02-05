import { useEffect } from "react";
import * as React from 'react';
import axios from 'axios';
import PimsMessage from '../../../views/common/Message';

const guessMethod = (resourceData) => {
    if (resourceData.hasOwnProperty("id")) {
        return "put";
    }
    return "post";
};

const guessUrl = (resourceData) => {
    if (resourceData.hasOwnProperty("id")) {
        return "/user-management/resources/" + resourceData.id;
    }
    return "/user-management/resources";
};

const generateParameters = (parameterKeys) => {
    if (parameterKeys && parameterKeys.length > 0) {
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
    const [message, setMessage] = React.useState({
        errorMessage: false,
        successMessage: false,
        infoMessage: false,
        warningMessage: false
    });

    const [messageBody, setMessageBody] = React.useState("");

    let resourceData = props.resourceData;
    let parameterKeys = resourceData.parameterKeys;
    console.log(generateParameters(parameterKeys));
    resourceData.template.parameters = generateParameters(parameterKeys);
    delete resourceData.parameterKeys;

    useEffect(() => {
        axios[guessMethod(resourceData)](guessUrl(resourceData), resourceData)
            .then(() => {
                setMessage({ successMessage: true });
                setMessageBody(`Reource [${resourceData.name}] Successfully Saved`);
            })
            .catch(error => {
                console.error("Error:", error);
                setMessage({ errorMessage: true });
                setMessageBody(`Resource [${resourceData.name}] Failed To Update, error [${error.message}]`);
            });
    }, [resourceData]);

    return <PimsMessage messageState={message} message={messageBody} />;
};

export default GroupUpdateCreate;
