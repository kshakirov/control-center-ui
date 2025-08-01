import {
    Stack,
    IconButton,
    Tooltip
} from '@mui/material';

import AnalyticsIcon from '@mui/icons-material/Analytics';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

import {
    styled
} from '@mui/material/styles';

import {
    blue,
    red,
    green
} from '@mui/material/colors';

import {
    GridColumnHeaderTitle
} from '@mui/x-data-grid';

import {
    Link
} from 'react-router-dom';

import {
    DEFAULT_PAGINATION
} from '../../../common/simpleList/DataGrid';

const CellValue = styled('span')(({
    color
}) => ({
    color: color
}));

const renderIdColumnId = row => {
    if (row.pendingEntityId >= 0) {
        return <span>Not assigned (reserved {row.pendingEntityId})</span>;
    }

    if (row.entityId && row.entityTypeId) {
        return <Link to={`/entities/${row.entityTypeId}/${row.entityId}`}>{row.entityId}</Link>;
    }

    return <span>Unknown</span>;
}

const createIdColumn = (
    onAccept = () => Promise.resolve(),
    onReject = () => Promise.resolve()
) => ({
    field: 'id',
    headerName: 'ID',
    minWidth: 350,
    renderCell: ({ row }) => <Stack
        spacing={0.5}
        direction="row"
        alignItems="center"
    >
        {renderIdColumnId(row)}
        {!row.processed && <>
            <Tooltip arrow title="Accept">
                <IconButton
                    size="small"
                    color="success"
                    onClick={() => onAccept && onAccept(row.id)}
                >
                    <CheckCircleIcon />
                </IconButton>
            </Tooltip>
            <Tooltip arrow title="Reject">
                <IconButton
                    size="small"
                    color="error"
                    onClick={() => onReject && onReject(row.id)}
                >
                    <CancelIcon />
                </IconButton>
            </Tooltip>
        </>}
    </Stack>
});

const createFieldId = (rootField, subFieldId) => `field-${rootField.id}-${subFieldId}`;

const formatValue = value => {
    if (value !== undefined && value !== null && typeof value !== 'string') {
        return JSON.stringify(value);
    }

    return value;
};

const createColumn = (
    rootField,
    subFieldId,
    subFieldName,
    cellColor,
    onOpen = () => {},
    canOpen = false
) => ({
    field: createFieldId(rootField, subFieldId),
    headerName: `${rootField.name}: ${subFieldName}`,
    minWidth: 100,
    flex: 1,
    renderHeader: ({ colDef }) => <GridColumnHeaderTitle
        label={subFieldName}
        description={colDef.description}
        columnWidth={colDef.computedWidth} />,
    valueFormatter: ({ value }) => formatValue(value),
    renderCell: ({ id, formattedValue }) => <Stack
        spacing={0.5}
        direction="row"
        alignItems="center"
    >
        {canOpen && <Tooltip arrow title="Open for more details">
            <IconButton
                size="small"
                onClick={() => onOpen && onOpen(rootField, id)}
            >
                <AnalyticsIcon />
            </IconButton>
        </Tooltip>}
        <Tooltip arrow followCursor title={formattedValue}>
            <CellValue color={cellColor}>{formattedValue}</CellValue>
        </Tooltip>
    </Stack>
});

const createTableModel = (
    audit,
    onOpen = () => {},
    onAccept = () => Promise.resolve(),
    onReject = () => Promise.resolve()
) => {
    if (!audit) {
        return {
            columns: [],
            groups: [],
            rows: [],
            rowCount: -1,
            pagination: DEFAULT_PAGINATION
        };
    }

    const rows = audit.data?.content?.reduce((result, entity) => {
        const row = {
            id: entity.id,
            entityId: entity.entityId,
            entityTypeId: entity.entityTypeId,
            pendingEntityId: entity.pendingEntityId,
            processed: entity.processed
        };

        audit.fields?.forEach(rootField => {
            const changesItem = entity.changes?.find(changesItem => changesItem.fieldId === rootField.id);

            rootField.settings?.showCurrent && (row[createFieldId(rootField, 'current')] = changesItem?.current);
            rootField.settings?.showFrom && (row[createFieldId(rootField, 'from')] = changesItem?.from);
            rootField.settings?.showTo && (row[createFieldId(rootField, 'to')] = changesItem?.to);
        });
        
        result[row.id] = row;

        return result;
    }, {}) || {};

    const onOpenImpl = (rootField, rowId) => {
        if (!onOpen || !rows[rowId]) {
            return;
        }

        const row = rows[rowId];

        const cell = {};

        rootField.settings?.showCurrent && (cell.current = row[createFieldId(rootField, 'current')]);
        rootField.settings?.showFrom && (cell.from = row[createFieldId(rootField, 'from')]);
        rootField.settings?.showTo && (cell.to = row[createFieldId(rootField, 'to')]);

        onOpen(rootField, cell);
    };

    const columns = [
        createIdColumn(onAccept, onReject)
    ];

    const groups = [];

    audit.fields?.forEach(rootField => {
        const groupChildren = [];

        let canOpen = true;

        if (rootField.settings?.showCurrent) {
            columns.push(createColumn(rootField, 'current', 'Current', blue[600], onOpenImpl, canOpen));
            canOpen = false;

            groupChildren.push({
                field: createFieldId(rootField, 'current')
            });
        }

        if (rootField.settings?.showFrom) {
            columns.push(createColumn(rootField, 'from', 'From', red[600], onOpenImpl, canOpen));
            canOpen = false;

            groupChildren.push({
                field: createFieldId(rootField, 'from')
            });
        }

        if (rootField.settings?.showTo) {
            columns.push(createColumn(rootField, 'to', 'To', green[600], onOpenImpl, canOpen));
            canOpen = false;

            groupChildren.push({
                field: createFieldId(rootField, 'to')
            });
        }

        if (groupChildren.length) {
            groups.push({
                groupId: `field-group-${rootField.id}`,
                headerName: rootField.name,
                children: groupChildren
            });
        }
    });

    return {
        columns: columns,
        groups: groups,
        rows: Object.values(rows),
        rowCount: audit.data?.pagination?.total || -1,
        pagination: {
            page: audit.data?.pagination?.page || DEFAULT_PAGINATION.page,
            pageSize: audit.data?.pagination?.rowsPerPage || DEFAULT_PAGINATION.pageSize
        }
    };
};

export default createTableModel;