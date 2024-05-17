import {
    styled
} from '@mui/material/styles';

import {
    Unstable_Grid2 as Grid,
    Skeleton
} from '@mui/material';

import {
    Link
} from 'react-router-dom';

const Label = styled('div')(() => ({
    textAlign: 'right',
    fontWeight: 'bold'
}));

const Value = styled('div')(() => ({
    textAlign: 'left',
}));

const renderValue = (value, url) => {
    if (url) {
        return <Link to={url}>{value}</Link>;
    }

    return value;
};

export default function StatsValue({
    loading = false,
    label = '',
    value,
    url
}) {
    return <>
        <Grid xs={3}>
            <Label>{label}:</Label>
        </Grid>
        <Grid xs={9}>
            {loading ? <Skeleton /> : <Value>{renderValue(value, url)}</Value>}
        </Grid>
    </>;
};