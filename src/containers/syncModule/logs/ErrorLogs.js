import {
    useState
} from "react";

import {
    useSearchParams
} from 'react-router-dom';

import MENUS from '../../../navigation/menus';

import LogsView from '../../../views/syncModule/logs/Logs';

export default function ErrorLogs() {
    const [searchParams] = useSearchParams();
    const [logsSearchParams] = useState(() => Array.from(searchParams.entries()).map(([key, value]) => ({
        key,
        value
    })));

    return <LogsView
        title="Error logs"
        menu={MENUS.SYNC}
        url="/sync-module/error-logs"
        searchParams={logsSearchParams} />;
};