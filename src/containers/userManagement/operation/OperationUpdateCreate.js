import {
    useState,
    useEffect,
    useCallback
} from "react";

import axios from 'axios';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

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

const OperationUpdateCreate = ({
    operationData
}) => {
    const [messageState, setMessageState] = useState(undefined);

    operationData.patterns = _change_empty_object_to_empty_array(operationData.patterns);

    useEffect(() => {
        axios[guessMethod(operationData)](guessUrl(operationData), operationData)
            .then(() => setMessageState({
                severity: MESSAGE_SEVERITY.SUCCESS,
                text: `Operation [${operationData.name}] Successfully Saved`
            }))
            .catch(error => {
                console.error("Error:", error);
                setMessageState({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: `Operation  [${operationData.name}] Failed To Update, error [${error.message}]`
                });
            });
    }, [operationData]);

    const cloaseMessage = useCallback(() => setMessageState(undefined), []);
            
    return <Message
        severity={messageState?.severity}
        text={messageState?.text}
        onClose={cloaseMessage} />;
};

export default OperationUpdateCreate;

//temporal solution

function _change_empty_object_to_empty_array(patterns) {
    if (JSON.stringify(patterns) === "{}") {
        return [];
    }
    return patterns;
}
