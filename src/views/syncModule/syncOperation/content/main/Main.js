import {
    Box,
    Grid
} from '@mui/material';

import GridItem from '../../../../common/GridItem';

import General from './general/General';
import Additional from './additional/Additional';
import RunSince from './since/RunSince';

export default function Main({
    loading = false,
    disabled = false,
    syncOperation = {},
    pipes = [],
    entityTypes = [],
    attributes = [],
    schemas = [],
    filters = [],
    validationState = {},
    onChange = () => {},
    onRefreshLastRun
}) {
    return <Box>
        <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
                <GridItem>
                    <General
                        loading={loading}
                        disabled={disabled}
                        syncOperation={syncOperation}
                        pipes={pipes}
                        entityTypes={entityTypes}
                        schemas={schemas}
                        filters={filters}
                        validationState={validationState}
                        onChange={onChange} />
                </GridItem>
            </Grid>
            <Grid item xs={12} md={6}>
                <GridItem>
                    <Additional
                        loading={loading}
                        disabled={disabled}
                        syncOperation={syncOperation}
                        pipes={pipes}
                        onChange={onChange} />
                </GridItem>
            </Grid>
            <Grid item xs={12} md={6}>
                <GridItem>
                    <RunSince
                        loading={loading}
                        disabled={disabled}
                        syncOperation={syncOperation}
                        attributes={attributes}
                        entityTypes={entityTypes}
                        onChange={onChange}
                        onRefreshLastRun={onRefreshLastRun} />
                </GridItem>
            </Grid>
        </Grid>
    </Box>;
}