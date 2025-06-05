import {
    useState
} from "react";

import {
    useSearchParams
} from 'react-router-dom';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import LogsView from '../../../views/syncModule/logs/Logs';

import useDocumentTitle from '../../hooks/useDocumentTitle';

export default function AuditLogs() {
    const [searchParams] = useSearchParams();
    const [logsSearchParams] = useState(() => Array.from(searchParams.entries()).map(([key, value]) => ({
        key,
        value
    })));

    useDocumentTitle('Audits');

    return <LogsView
        title="Audits"
        menu={MENU}
        url="/sync-module/audits"
        searchParams={logsSearchParams} />;
};