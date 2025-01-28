import {
    styled
} from '@mui/material/styles';

import {
    Link
} from 'react-router-dom';

import {
    Stack
} from '@mui/material';

import Uuid from '../../common/Uuid';

const StyledLink = styled(Link)(() => ({
    overflow: 'hidden',
    textOverflow: 'ellipsis'
}));

export default function OperationInfo({
    id,
    operationId = -1,
    children = ''
}) {
    return id ? <Stack spacing={0.5} useFlexGap>
        <Uuid>{id}</Uuid>
        {operationId > 0 && <StyledLink to={`/sync-operations/${operationId}`}>{children || operationId}</StyledLink>}
    </Stack> : <></>;
}