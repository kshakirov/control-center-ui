import {
    styled
} from '@mui/material/styles';

import {
    Stack,
    IconButton
} from '@mui/material';

import {
    Refresh as RefreshIcon
} from '@mui/icons-material';

import SingleSelect from '../../../../../common/SingleSelect';
import DateTimePicker from '../../../../../common/DateTimePicker';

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
    onChange = () => {}
}) {
    return <Stack spacing={2} direction="row">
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
                    disabled={loading || disabled}
                    onClick={() => {
                        // TODO
                    }}
                >
                    <RefreshIcon />
                </IconButton>
            </RefreshButtonWrapper>}
        </>}
    </Stack>;
}