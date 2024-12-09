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
    whiteSpace: 'nowrap'
}));

const RowHilight = styled('span')(() => ({
    fontWeight: 500
}));

const ButtonText = styled(Button)(() => ({
    minWidth: 'unset',
    padding: 'unset',
    lineHeight: 'unset'
}));

const linkComponentRenderer = to => forwardRef((props, ref) => <Link ref={ref} to={to} {...props} role={undefined} />);

export default function OperationStatsValue({
    children = {
        operationId: undefined,
        total: 0,
        processed: 0,
        failed: 0
    }
}) {
    const operationId = children?.operationId;
    const hasTotal = (children?.total || 0) > 0;
    const hasFailed = (children?.failed || 0) > 0;

    return <>
        <Row>Processed: <RowHilight>{children.processed || 0}</RowHilight></Row>
        {hasFailed && <Row>
            <span>Failed: </span>
            <Tooltip title="See errors">
                <ButtonText
                    size="small"
                    color="error"
                    component={linkComponentRenderer(operationId ? `/error-logs?operationid=${operationId}` : '/error-logs')}
                >{children.failed}</ButtonText>
            </Tooltip>
        </Row>}
        {hasTotal && <Row>Total: <RowHilight>{children.total}</RowHilight></Row>}
    </>;
}