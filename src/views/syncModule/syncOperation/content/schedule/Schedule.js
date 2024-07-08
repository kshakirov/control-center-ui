import {
    useCallback
} from 'react';

import {
    Box,
    Stack,
    Grid
} from '@mui/material';

import GridItem from '../../../../common/GridItem';
import FormControlInput from '../../../../common/FormControlInput';
import CheckBox from '../../../../common/CheckBox';

export default function Schedule({
    loading = false,
    disabled = false,
    syncOperation = {},
    validationState = {},
    onChange = () => {}
}) {
    const changeSchedule = useCallback(newProperties => onChange(({
        schedule
    }) => ({
        schedule: {
            ...schedule,
            ...newProperties
        }
    })), [onChange]);

    return <Box>
        <Grid container>
            <Grid item xs={12} md={6}>
                <GridItem>
                    <Stack spacing={2}>
                        <FormControlInput
                            id="sync-operation-schedule-cron"
                            label="Cron"
                            loading={loading}
                            disabled={disabled}
                            error={!!validationState.schedule?.cron}
                            helper={validationState.schedule?.cron}
                            value={syncOperation.schedule.cron}
                            onChange={cron => changeSchedule({
                                cron: cron
                            })} />
                        <CheckBox
                            label="Incremental"
                            loading={loading}
                            disabled={disabled}
                            defaultValue={syncOperation.schedule.incremental}
                            onChange={incremental => changeSchedule({
                                incremental: incremental
                            })} />
                    </Stack>
                </GridItem>
            </Grid>
        </Grid>
    </Box>;
}