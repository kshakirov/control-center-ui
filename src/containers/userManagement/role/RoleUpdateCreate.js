import {
    useState,
    useEffect,
    useCallback
} from "react";

import axios from 'axios';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

const guessMethod = (roleData) => {
    if (roleData.hasOwnProperty("id")) {
        return "put";
    }
    return "post";
};

const guessUrl = (roleData) => {
    if (roleData.hasOwnProperty("id")) {
        return "/user-management/roles/" + roleData.id;
    }
    return "/user-management/roles";
};

const RoleUpdateCreate = ({
    roleData
}) => {
    const [messageState, setMessageState] = useState(undefined);

    useEffect(() => {
        axios[guessMethod(roleData)](guessUrl(roleData), roleData)
            .then(() => setMessageState({
                severity: MESSAGE_SEVERITY.SUCCESS,
                text: `Role [${roleData.name}] Successfully Saved`
            }))
            .catch(error => {
                console.error("Error:", error);
                setMessageState({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: `Role [${roleData.name}] Failed To Update, error [${error.message}]`
                });
            });
    }, [roleData]);

    const cloaseMessage = useCallback(() => setMessageState(undefined), []);
    
    return <Message
        severity={messageState?.severity}
        text={messageState?.text}
        onClose={cloaseMessage} />;
};

export default RoleUpdateCreate;
