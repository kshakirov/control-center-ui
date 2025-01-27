import {
    Link
} from 'react-router-dom';

import {
    Stack
} from '@mui/material';

import Uuid from '../../common/Uuid';

export default function Parent({
    id = -1,
    operationId = -1,
    children = ''
}) {
    return id > 0 ? <Stack spacing={0.5} useFlexGap>
        <Uuid>{id}</Uuid>
        {operationId > 0 && <Link to={`/sync-operations/${operationId}`}>{children || operationId}</Link>}
    </Stack> : <></>;
}