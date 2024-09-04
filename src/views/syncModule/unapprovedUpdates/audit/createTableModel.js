import {
    Stack,
    IconButton,
    Tooltip
} from '@mui/material';

import AnalyticsIcon from '@mui/icons-material/Analytics';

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

const createFieldId = (rootField, subFieldId) => `field-${rootField.id}-${subFieldId}`;

const createColumn = (
    rootField,
    subFieldId,
    subFieldName,
    cellColor,
    onClick
) => ({
    field: createFieldId(rootField, subFieldId),
    headerName: `${rootField.name}: ${subFieldName}`,
    minWidth: 100,
    flex: 1,
    renderHeader: ({ colDef }) => <GridColumnHeaderTitle
        label={subFieldName}
        description={colDef.description}
        columnWidth={colDef.computedWidth} />,
    valueFormatter: ({ value }) => value && typeof value !== 'string' ? JSON.stringify(value) : value,
    renderCell: ({ id, formattedValue }) => <Stack
        direction="row"
        alignItems="center"
    >
        {onClick && <Tooltip arrow title="Open for more details">
            <IconButton
                size="small"
                onClick={() => onClick && onClick(rootField, id)}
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
    onOpen = () => {}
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
            pendingEntityId: entity.pendingEntityId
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

    const onGroupClick = (rootField, rowId) => {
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
        {
            field: 'id',
            headerName: 'ID',
            minWidth: 300,
            renderCell: ({ row }) => {
                if (row.pendingEntityId >= 0) {
                    return <span>Not assigned (reserved {row.pendingEntityId})</span>;
                }

                if (row.entityId) {
                    return <Link to={`/products/${row.entityId}`}>{row.entityId}</Link>;
                }

                return <span>Unknown</span>;
            }
        }
    ];

    const groups = [];

    audit.fields?.forEach(rootField => {
        const groupChildren = [];

        let fieldOnGroupClick = onGroupClick;

        if (rootField.settings?.showCurrent) {
            columns.push(createColumn(rootField, 'current', 'Current', blue[600], fieldOnGroupClick));
            fieldOnGroupClick = undefined;

            groupChildren.push({
                field: createFieldId(rootField, 'current')
            });
        }

        if (rootField.settings?.showFrom) {
            columns.push(createColumn(rootField, 'from', 'From', red[600], fieldOnGroupClick));
            fieldOnGroupClick = undefined;

            groupChildren.push({
                field: createFieldId(rootField, 'from')
            });
        }

        if (rootField.settings?.showTo) {
            columns.push(createColumn(rootField, 'to', 'To', green[600], fieldOnGroupClick));
            fieldOnGroupClick = undefined;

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