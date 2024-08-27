import {
    useState,
    useCallback
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Stack,
    IconButton,
    Snackbar,
    Alert
} from '@mui/material';

import {
    Refresh as RefreshIcon
} from '@mui/icons-material';

import SingleSelect from '../../../../../common/SingleSelect';
import DateTimePicker from '../../../../../common/DateTimePicker';

import dateUtils from '../../../../../common/utils/date';

import typeUtils from '../../../utils/type';
import sinceUtils from '../../../utils/since';

const RefreshButtonWrapper = styled('div')(() => ({
    alignContent: 'center'
}));

const TYPES_AS_MENU_ITEMS = Object.values(sinceUtils.TYPES);

const isShowDateTimePicker = syncOperation => {
    if (syncOperation.type === typeUtils.TYPES.OPERATIONS_LIST.id) {
        return syncOperation.runSince.typeId !== sinceUtils.TYPES.LAST_RUN.id;
    }

    return true;
};

export default function RunSince({
    loading = false,
    disabled = false,
    syncOperation = {},
    onChange = () => {},
    onRefreshLastRun
}) {
    const [refreshingLastRun, setRefreshingLastRun] = useState(false);
    const [refreshedLastRun, setRefreshedLastRun] = useState(null);

    const updateOperationLastRun = useCallback(lastRun => {
        const checkedLastRun = lastRun <= 0 ? dateUtils.UNIX_START_DATE : lastRun;
        
        onChange({
            lastRun: checkedLastRun,
            runSince: sinceUtils.create(checkedLastRun, syncOperation.runSince)
        });

        setRefreshedLastRun(dateUtils.formatDateTime(checkedLastRun));
    }, [syncOperation.runSince, onChange]);

    const refreshLastRun = useCallback(() => {
        if (!onRefreshLastRun) {
            return;
        }

        setRefreshingLastRun(true);

        const lastRunResult = onRefreshLastRun();
        if (lastRunResult instanceof Promise) {
            lastRunResult
                .then(result => updateOperationLastRun(result.lastRun))
                .catch(() => {}) // Ignore errors
                .finally(() => setRefreshingLastRun(false));
        } else {
            updateOperationLastRun(lastRunResult.lastRun);
            setRefreshingLastRun(false);
        }
    }, [onRefreshLastRun, updateOperationLastRun]);

    const clearRefreshedLastRun = useCallback(() => setRefreshedLastRun(null), []);

    return <>
        <Stack spacing={2} direction="row">
            <SingleSelect
                id="sync-operation-run-since-type"
                label="Run since"
                loading={loading}
                disabled={disabled}
                menuItems={TYPES_AS_MENU_ITEMS}
                value={syncOperation.runSince.typeId}
                onChange={typeId => onChange({
                    runSince: sinceUtils.create(syncOperation.lastRun, syncOperation.runSince, {
                        typeId: typeId
                    })
                })} />
            {isShowDateTimePicker(syncOperation) && <>
                <DateTimePicker
                    id="sync-operation-run-since-date"
                    label="Date"
                    loading={loading}
                    disabled={disabled || syncOperation.runSince.typeId !== sinceUtils.TYPES.MANUAL.id}
                    value={syncOperation.runSince.date}
                    onChange={date => onChange({
                        runSince: sinceUtils.create(syncOperation.lastRun, syncOperation.runSince, {
                            date: date
                        })
                    })} />
                {syncOperation.runSince.typeId === sinceUtils.TYPES.LAST_RUN.id && <RefreshButtonWrapper>
                    <IconButton
                        disabled={loading || disabled || refreshingLastRun}
                        onClick={refreshLastRun}
                    >
                        <RefreshIcon />
                    </IconButton>
                </RefreshButtonWrapper>}
            </>}
        </Stack>
        <Snackbar open={!!refreshedLastRun} autoHideDuration={3000} onClose={clearRefreshedLastRun}>
            <Alert severity="info" variant="filled" onClose={clearRefreshedLastRun}>
                Last run was updated to {refreshedLastRun}
            </Alert>
        </Snackbar>
    </>;
}