
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';

import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import Main from "./main/Main";

export default function Attribute({
    breadcrumbs
}) {
    return <Container>
        <Grid container spacing={0}>
            <Grid item xs={12}>
                <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
            </Grid>
            <Grid item xs={12}>
                <Main />
            </Grid>
        </Grid>
    </Container>;
}