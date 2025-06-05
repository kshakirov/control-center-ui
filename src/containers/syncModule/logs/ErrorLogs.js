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

export default function ErrorLogs() {
    const [searchParams] = useSearchParams();
    const [logsSearchParams] = useState(() => Array.from(searchParams.entries()).map(([key, value]) => ({
        key,
        value
    })));

    useDocumentTitle('Error logs');

    return <LogsView
        title="Error logs"
        menu={MENU}
        url="/sync-module/error-logs"
        searchParams={logsSearchParams} />;
};