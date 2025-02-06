import {
    useState,
    useEffect,
    useCallback
} from "react";

import axios from 'axios';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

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

const RuleUpdateCreate = ({
    ruleData,
    updateFlagFun
}) => {
    const [messageState, setMessageState] = useState(undefined);

    useEffect(() => {
        axios[guessMethod(ruleData)](guessUrl(ruleData), ruleData)
            .then(() => setMessageState({
                severity: MESSAGE_SEVERITY.SUCCESS,
                text: `Rule [${ruleData.name}] Successfully Saved, Close to Proceed Further`
            }))
            .catch(error => {
                console.error("Error:", error);
                setMessageState({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: `Rule [${ruleData.name}] Failed To Update, error [${error.message}], Close to Tryp Again`
                });
            });
    }, [ruleData]);

    const cloaseMessage = useCallback(() => {
        setMessageState(undefined);
        updateFlagFun && updateFlagFun();
    }, [updateFlagFun]);
                    
    return <Message
        severity={messageState?.severity}
        text={messageState?.text}
        onClose={cloaseMessage} />;
};

export default RuleUpdateCreate;
