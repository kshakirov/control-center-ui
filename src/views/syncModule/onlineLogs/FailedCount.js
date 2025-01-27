import {
    forwardRef
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Link
} from 'react-router-dom';

import {
    Tooltip,
    Button
} from '@mui/material';

const ButtonText = styled(Button)(() => ({
    minWidth: 'unset',
    padding: 'unset',
    lineHeight: 'unset'
}));

const linkComponentRenderer = to => forwardRef((props, ref) => <Link ref={ref} to={to} {...props} role={undefined} />);

export default function FailedCount({
    id = -1,
    children = 0
}) {
    return children > 0 ? <Tooltip title="See errors">
        <ButtonText
            size="small"
            color="error"
            component={linkComponentRenderer(`/error-logs?operationid=${id}`)}
        >{children}</ButtonText>
    </Tooltip> : <span>{children}</span>;
}