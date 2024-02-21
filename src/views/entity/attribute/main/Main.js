import Grid from '@mui/material/Grid';

import General from './General';
import Validators from './Validators';
import Properties from './Properties';

export default function Main({
    
}) {
    return <Grid container spacing={0}>
        <Grid item xs={6}>
            <General />
        </Grid>
        <Grid container item xs={6}>
            <Grid item xs={12}>
                <Validators />
            </Grid>
            <Grid item xs={12}>
                <Properties />
            </Grid>
        </Grid>
    </Grid>;
}