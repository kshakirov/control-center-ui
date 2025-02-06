import {
    useState,
    useEffect,
    useCallback
} from "react";

import axios from 'axios';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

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

const ResourceUpdateCreate = ({
    resourceData
}) => {
    const [messageState, setMessageState] = useState(undefined);

    let parameterKeys = resourceData.parameterKeys;
    console.log(generateParameters(parameterKeys));
    resourceData.template.parameters = generateParameters(parameterKeys);
    delete resourceData.parameterKeys;

    useEffect(() => {
        axios[guessMethod(resourceData)](guessUrl(resourceData), resourceData)
            .then(() => setMessageState({
                severity: MESSAGE_SEVERITY.SUCCESS,
                text: `Resource [${resourceData.name}] Successfully Saved`
            }))
            .catch(error => {
                console.error("Error:", error);
                setMessageState({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: `Resource [${resourceData.name}] Failed To Update, error [${error.message}]`
                });
            });
    }, [resourceData]);

    const cloaseMessage = useCallback(() => setMessageState(undefined), []);

    return <Message
        severity={messageState?.severity}
        text={messageState?.text}
        onClose={cloaseMessage} />;
};

export default ResourceUpdateCreate;
