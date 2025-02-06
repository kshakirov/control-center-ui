import {
    useState,
    useEffect,
    useCallback
} from "react";

import axios from 'axios';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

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

const UserUpdate = ({
    userData
}) => {
    const [messageState, setMessageState] = useState(undefined);

    useEffect(() => {
        axios[guessMethod(userData)](guessUrl(userData), userData)
            .then(() => setMessageState({
                severity: MESSAGE_SEVERITY.SUCCESS,
                text: `User [${userData.login}] Successfully Updated`
            }))
            .catch(error => {
                console.error("Error:", error);
                setMessageState({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: `User [${userData.login}] Failed To Update, error [${error.message}]`
                });
            });
    }, [userData]);

    const cloaseMessage = useCallback(() => setMessageState(undefined), []);
        
    return <Message
        severity={messageState?.severity}
        text={messageState?.text}
        onClose={cloaseMessage} />;
};

export default UserUpdate;
