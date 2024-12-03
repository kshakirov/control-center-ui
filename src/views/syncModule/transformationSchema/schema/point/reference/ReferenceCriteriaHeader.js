import {
    styled
} from '@mui/material/styles';

import {
    Box,
    Stack,
    Grid,
    Typography
} from '@mui/material';

const SpacePlaceholder = styled('div')(({
    width = 0
}) => ({
    width: `${width}px`
}));

// Must have same the structure and dimensions as ReferenceCriteria component
export default function ReferenceCriteriaHeader({
    inputName = undefined,
    outputName = undefined
}) {
    return <Stack direction="row" alignItems="center" spacing={1}>
        <SpacePlaceholder width={20} />
        <Box flex={1}>
            <Grid container spacing={1}>
                <Grid item xs={4}>
                    <Typography variant="caption">{inputName}</Typography>
                </Grid>
                <Grid item xs={4} />
                <Grid item xs={4}>
                    <Typography variant="caption">{outputName}</Typography>
                </Grid>
            </Grid>
        </Box>
        <SpacePlaceholder width={28} />
    </Stack>;
}