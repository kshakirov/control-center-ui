import {
    Typography,
    Box,
    Unstable_Grid2 as Grid
} from '@mui/material';

import DateTime from '../../../common/DateTime';

import StatsValue from './StatsValue';

export default function Stats({
    loading = false,
    stats = {}
}) {
    if (!stats.requiresApproval && !loading) {
        return <Typography variant="h6" textAlign="left">Operation has already been processed</Typography>
    }

    return <Box>
        <Grid container columnSpacing={1}>
            <Grid xs={12} md={4}>
                <Grid container columnSpacing={1}>
                    <StatsValue loading={loading} label="Operation" value={stats.operationName} url={`/custom-sync-operations/${stats.operationId}`} />
                    <StatsValue loading={loading} label="User" value={stats.user} />
                    <StatsValue loading={loading} label="Last update" value={<DateTime>{stats.lastUpdatedAt}</DateTime>} />
                </Grid>
            </Grid>
            <Grid xs={12} md={4}>
                <Grid container columnSpacing={1}>
                    <StatsValue loading={loading} label="Submitted" value={stats.submittedEntities} />
                    <StatsValue loading={loading} label="Processed" value={stats.processedEntities} />
                    <StatsValue loading={loading} label="Failed" value={stats.failedEntities} />
                </Grid>
            </Grid>
        </Grid>
    </Box>;
};