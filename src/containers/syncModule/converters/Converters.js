import {
    useState,
    useCallback,
    useEffect
} from 'react';

import axios from 'axios';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

import ConvertersView from '../../../views/syncModule/converters/Converters.js';

import useDocumentTitle from '../../hooks/useDocumentTitle';

export default function Converters() {
    const [convertersLoading, setConvertersLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [converters, setConverters] = useState([]);

    useEffect(() => {
        setConvertersLoading(true);
        axios.get('/sync-module/converters')
            .then(res => setConverters(res.data))
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setConvertersLoading(false));
    }, []);
    
    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('Converters');

    return <>
        <ConvertersView
            menu={MENU}
            loading={convertersLoading}
            converters={converters} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
}