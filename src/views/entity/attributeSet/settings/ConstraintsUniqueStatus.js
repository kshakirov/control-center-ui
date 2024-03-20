import {
    Alert
} from '@mui/material';

import roleUtils from '../utils/role';

export default function ConstraintsUniqueStatus({
    attributeSet = {}
}) {
    return <>
        {attributeSet.role === roleUtils.ROLES.INDEX.id && <>
            {attributeSet.constraints?.unique && <Alert severity="success">INDEXED</Alert>}
            {!attributeSet.constraints?.unique && <Alert severity="warning">NOT INDEXED</Alert>}
        </>}
    </>;
}