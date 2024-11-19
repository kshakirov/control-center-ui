import {
    Box,
    Grid
} from '@mui/material';

import GridItem from '../../../common/GridItem';

import General from './general/General';
import Properties from './properties/Properties';

export default function Main({
    loading = false,
    disabled = false,
    entityType = {},
    validationState = {},
    onChange = () => {}
}) {
    return <Box>
        <Grid container spacing={1}>
            <Grid item xs={12} md={6}>
                <GridItem>
                    <General
                        loading={loading}
                        disabled={disabled}
                        entityType={entityType}
                        validationState={validationState}
                        onChange={onChange} />
                </GridItem>
            </Grid>
            <Grid item xs={12} md={6}>
                <GridItem>
                    <Properties
                        loading={loading}
                        disabled={disabled}
                        entityType={entityType}
                        onChange={onChange} />
                </GridItem>
            </Grid>
        </Grid>
    </Box>;
}