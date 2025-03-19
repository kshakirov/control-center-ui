import {
    Stack,
    FormLabel
} from '@mui/material';

export default function OperationStatusSelectRow({
    label = '',
    children
}) {
    return <Stack direction="row" alignItems="center">
        <FormLabel>{label}:</FormLabel>
        {children}
    </Stack>;
}