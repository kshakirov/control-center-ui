import {
    Stack
} from '@mui/material';

import {
    Link
} from 'react-router-dom';

import Uuid from '../../../common/Uuid';

import routeUtils from '../../../../router/route';

export default function ParentOperationValue({
    link,
    children = {
        name: undefined,
        parentId: undefined
    }
}) {
    return <Stack spacing={0.5} useFlexGap>
        {children.parentId && <Uuid maxWidth="150px">{children.parentId}</Uuid>}
        {link ? <Link
            to={routeUtils.createPath(link.type, link.parameters)}
        >{children.name}</Link> : <span>{children.name}</span>}
    </Stack>;
}