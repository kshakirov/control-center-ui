import { useEffect } from "react";
import * as React from 'react';
import axios from 'axios';
import PimsMessage from '../../../views/common/Message';

const guessMethod = (userData) => {
    if (userData.hasOwnProperty("id")) {
        return "put";
    }
    return "post";
};

const guessUrl = (userData) => {
    if (userData.hasOwnProperty("id")) {
        return "/user-management/users/" + userData.id;
    }
    return "/user-management/users";
};

const UserUpdate = (props) => {
    const [message, setMessage] = React.useState({
        errorMessage: false,
        successMessage: false,
        infoMessage: false,
        warningMessage: false
    });

    const [messageBody, setMessageBody] = React.useState("");

    let userData = props.userData;
    useEffect(() => {
        axios[guessMethod(userData)](guessUrl(userData), userData)
            .then(() => {
                setMessage({ successMessage: true });
                setMessageBody(`User [${userData.login}] Successfully Updated`);
            })
            .catch(error => {
                console.error("Error:", error);
                setMessage({ errorMessage: true });
                setMessageBody(`User [${userData.login}] Failed To Update, error [${error.message}]`);
            });
    }, [userData]);

    return <PimsMessage messageState={message} message={messageBody} />;
};

export default UserUpdate;
