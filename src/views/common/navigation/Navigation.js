import {
    Stack,
} from '@mui/material';

export default function Navigation({
    children,
    ...other
}) {
    return <Stack
        direction="row"
        alignItems="center"
        flexWrap="wrap"
        spacing={1}
        useFlexGap
        {...other}
    >{children}</Stack>;
};