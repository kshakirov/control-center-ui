import {
    Box,
    Grid
} from '@mui/material';

import GridItem from '../../../common/GridItem.js';

import Settings from "./settings/Settings";

export default function Main({
    loading = false,
    disabled = false,
    transformationSchema = {},
    entityTypes = [],
    validationState = {},
    onChange = () => {}
}) {
    return <Box>
        <Grid container spacing={1}>
            <Grid item xs={12} md={6}>
                <GridItem>
                    <Settings
                        loading={loading}
                        disabled={disabled}
                        transformationSchema={transformationSchema}
                        entityTypes={entityTypes}
                        validationState={validationState}
                        onChange={onChange} />
                </GridItem>
            </Grid>
        </Grid>
    </Box>;
};