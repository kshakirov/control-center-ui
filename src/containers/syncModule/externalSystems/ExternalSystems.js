import {
    useState,
    useEffect
} from 'react';

import axios from 'axios';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import ExternalSystemsView from '../../../views/syncModule/externalSystems/ExternalSystems';

import useDocumentTitle from '../../hooks/useDocumentTitle';

export default function ExternalSystems() {
    const [externalSystemsLoading, setExternalSystemsLoading] = useState(true);
    const [externalSystems, setExternalSystems] = useState([]);

    useEffect(() => {
        setExternalSystemsLoading(true);
        axios.get('/sync-module/external-systems')
            .then(res => setExternalSystems(res.data?.externalSystems || []))
            .catch(e => console.log(e))
            .finally(() => setExternalSystemsLoading(false));
    }, []);

    useDocumentTitle('External systems');

    return <ExternalSystemsView
        menu={MENU}
        loading={externalSystemsLoading}
        externalSystems={externalSystems} />;
}