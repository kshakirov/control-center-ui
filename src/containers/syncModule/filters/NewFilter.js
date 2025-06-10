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

import FilterView from '../../../views/syncModule/filter/Filter';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const PARENT = {
    title: 'Filters',
    url: '/filters'
};

export default function NewFilter() {
    const navigate = useNavigate();

    const [messageData, setMessageData] = useState(undefined);
    const [initialFilter] = useState({});

    const save = useCallback(data => {
        return axios.post('/sync-module/filters', data)
            .then(({
                data
            }) => navigate({
                pathname: `/filters/${data?.filter?.id || ''}`,
            }))
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }));
    }, [navigate]);

    const close = useCallback(() => navigate({
        pathname: '/filters'
    }), [navigate]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('New filter');

    return <>
        <FilterView
            parent={PARENT}
            title="New filter"
            menu={MENU}
            autofillSlug
            filter={initialFilter}
            onSave={save}
            onClose={close} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
};
