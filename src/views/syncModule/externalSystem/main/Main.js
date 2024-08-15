import {
    Box,
    Grid
} from '@mui/material';

import GridItem from '../../../common/GridItem.js';

import Settings from "./settings/Settings";

export default function Main({
    loading = false,
    disabled = false,
    externalSystem = {},
    validationState = {},
    onChange = () => {}
}) {
    return <Box>
        <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
                <GridItem>
                    <Settings
                        loading={loading}
                        disabled={disabled}
                        externalSystem={externalSystem}
                        validationState={validationState}
                        onChange={onChange} />
                </GridItem>
            </Grid>
        </Grid>
    </Box>;
};