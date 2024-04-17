import {
    Box,
    Grid
} from '@mui/material';

import GridItem from '../../../common/GridItem.js';

import Settings from "./settings/Settings";
import Test from "./test/Test";

export default function Main({
    loading = false,
    disabled = false,
    converter = {},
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
                        converter={converter}
                        validationState={validationState}
                        onChange={onChange} />
                </GridItem>
            </Grid>
            <Grid item xs={12} md={6}>
                <GridItem>
                    <Test
                        loading={loading}
                        disabled={disabled}
                        converter={converter}
                        onChange={onChange} />
                </GridItem>
            </Grid>
        </Grid>
    </Box>;
};