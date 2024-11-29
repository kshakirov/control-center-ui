import {
    useState
} from "react";

import {
    useSearchParams
} from 'react-router-dom';

import MENUS from '../../../navigation/menus';

import LogsView from '../../../views/syncModule/logs/Logs';

export default function AuditLogs() {
    const [searchParams] = useSearchParams();
    const [logsSearchParams] = useState(() => Array.from(searchParams.entries()).map(([key, value]) => ({
        key,
        value
    })));

    return <LogsView
        title="Audits"
        menu={MENUS.SYNC}
        url="/sync-module/audits"
        searchParams={logsSearchParams} />;
};