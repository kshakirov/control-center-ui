import {
    forwardRef
} from "react";

import {
    styled
} from '@mui/material/styles';

import {
    Button,
    Tooltip
} from '@mui/material';

import {
    Link
} from 'react-router-dom';

const Row = styled('div')(() => ({
    textWrap: 'nowrap'
}));

const ButtonText = styled(Button)(() => ({
    minWidth: 'unset',
    padding: 'unset',
    lineHeight: 'unset'
}));

const linkComponentRenderer = to => forwardRef((props, ref) => <Link ref={ref} to={to} {...props} role={undefined} />);

export default function OperationStatsValue({
    children = {
        processed: 0,
        failed: 0
    }
}) {
    const hasProcessed = (children?.processed || 0) > 0;
    const hasFailed = (children?.failed || 0) > 0;
    const operationId = children?.operationId;

    return <>
        {hasProcessed && <Row>Processed: {children.processed}</Row>}
        {hasFailed && <Row>
            <span>Failed: </span>
            <Tooltip title="See errors">
                <ButtonText
                    color="error"
                    component={linkComponentRenderer(operationId ? `/error-logs?operationid=${operationId}` : '/error-logs')}
                >{children.failed}</ButtonText>
            </Tooltip>
        </Row>}
    </>;
}