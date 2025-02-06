import {
    useState,
    useEffect,
    useCallback
} from "react";

import axios from 'axios';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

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

const GroupUpdateCreate = ({
    groupData
}) => {
    const [messageState, setMessageState] = useState(undefined);

    useEffect(() => {
        axios[guessMethod(groupData)](guessUrl(groupData), groupData)
            .then(() => setMessageState({
                severity: MESSAGE_SEVERITY.SUCCESS,
                text: `Group [${groupData.name}] Successfully Saved`
            }))
            .catch(error => {
                console.error("Error:", error);
                setMessageState({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: `Group [${groupData.name}] Failed To Update, error [${error.message}]`
                });
            });
    }, [groupData]);

    const cloaseMessage = useCallback(() => setMessageState(undefined), []);
                
    return <Message
        severity={messageState?.severity}
        text={messageState?.text}
        onClose={cloaseMessage} />;
};

export default GroupUpdateCreate;
