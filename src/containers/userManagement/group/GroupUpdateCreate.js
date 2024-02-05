import { useEffect } from "react";
import * as React from 'react';
import axios from 'axios';
import PimsMessage from '../../../views/common/Message';

const guessMethod = (groupData) => {
    if (groupData.hasOwnProperty("id")) {
        return "put";
    }
    return "post";
};

const guessUrl = (groupData) => {
    if (groupData.hasOwnProperty("id")) {
        return "/user-management/groups/" + groupData.id;
    }
    return "/user-management/groups";
};

const GroupUpdateCreate = (props) => {
    const [message, setMessage] = React.useState({
        errorMessage: false,
        successMessage: false,
        infoMessage: false,
        warningMessage: false
    });

    const [messageBody, setMessageBody] = React.useState("");

    let groupData = props.groupData;
    useEffect(() => {
        axios[guessMethod(groupData)](guessUrl(groupData), groupData)
            .then(response => {
                setMessage({ successMessage: true });
                setMessageBody(`Group [${groupData.name}] Successfully Saved`);
            })
            .catch(error => {
                console.error("Error:", error);
                setMessage({ errorMessage: true });
                setMessageBody(`Group [${groupData.name}] Failed To Update, error [${error.message}]`);
            });
    }, [groupData]);

    return (
        <PimsMessage messageState={message} message={messageBody} />
    );
};

export default GroupUpdateCreate;
