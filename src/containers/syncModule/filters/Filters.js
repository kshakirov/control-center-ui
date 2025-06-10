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

import FiltersView from '../../../views/syncModule/filters/Filters';

import useDocumentTitle from '../../hooks/useDocumentTitle';

export default function Filters() {
    const [filtersLoading, setFiltersLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [filters, setFilters] = useState([]);

    useEffect(() => {
        setFiltersLoading(true);
        axios.get('/sync-module/filters')
            .then(res => setFilters(res.data))
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setFiltersLoading(false));
    }, []);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('Filters');

    return <>
        <FiltersView
            menu={MENU}
            loading={filtersLoading}
            filters={filters} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
}