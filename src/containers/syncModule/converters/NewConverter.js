import {
    useState,
    useCallback
} from 'react';

import {
    useNavigate
} from 'react-router-dom';

import axios from 'axios';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

import ConverterView from '../../../views/syncModule/converter/Converter';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const PARENT = {
    title: 'Converters',
    url: '/converters'
};

export default function NewConverter() {
    const navigate = useNavigate();

    const [messageData, setMessageData] = useState(undefined);
    const [initialConverter] = useState({});

    const save = useCallback(data => {
        return axios.post('/sync-module/converters', data)
            .then(({
                data
            }) => navigate({
                pathname: `/converters/${data?.converter?.id || ''}`,
            }))
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }));
    }, [navigate]);

    const close = useCallback(() => navigate({
        pathname: '/converters'
    }), [navigate]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('New converter');

    return <>
        <ConverterView
            parent={PARENT}
            title="New converter"
            menu={MENU}
            autofillSlug
            converter={initialConverter}
            onSave={save}
            onClose={close} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
};
