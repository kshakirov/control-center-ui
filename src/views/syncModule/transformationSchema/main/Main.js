import {
    Box,
    Grid,
} from '@mui/material';

import Settings from './settings/Settings';

export default function Main({
    loading = false,
    disabled = false,
    transformationSchema = {},
    entityTypes = [],
    validationState = {},
    onChange = () => {}
}) {
    return (
        <Box>
            <Grid container spacing={1} justifyContent="center">
                <Grid item xs={12} md={8} lg={6} xl={4}>
                    <Settings
                        loading={loading}
                        disabled={disabled}
                        transformationSchema={transformationSchema}
                        entityTypes={entityTypes}
                        validationState={validationState}
                        onChange={onChange}
                    />
                </Grid>
            </Grid>
        </Box>
    );
};