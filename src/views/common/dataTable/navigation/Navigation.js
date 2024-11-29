import {
    Stack,
} from '@mui/material';

import tableUtils from '../utils/table';

export default function Navigation({
    components = tableUtils.DEFAULT_SLOTS.navigation,
    ...other
}) {
    return <Stack
        direction="row"
        alignItems="center"
        flexWrap="wrap"
        spacing={1}
        useFlexGap
        {...other}
    >{components}</Stack>;
};