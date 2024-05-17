import {
    Tooltip
} from '@mui/material';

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

const createFieldId = (attribute, columnId) => `attribute-${attribute.id}-${columnId}`;

const createColumn = (attribute, columnId, columnName, cellColor) => ({
    field: createFieldId(attribute, columnId),
    headerName: `${attribute.name}: ${columnName}`,
    minWidth: 100,
    flex: 1,
    renderHeader: ({ colDef }) => <GridColumnHeaderTitle
        label={columnName}
        description={colDef.description}
        columnWidth={colDef.computedWidth} />,
    valueFormatter: ({ value }) => value && typeof value !== 'string' ? JSON.stringify(value) : value,
    renderCell: ({ formattedValue }) => <Tooltip arrow title={formattedValue}>
        <CellValue color={cellColor}>{formattedValue}</CellValue>
    </Tooltip>
});

const createTableModel = audit => {
    if (!audit) {
        return {
            columns: [],
            groups: [],
            rows: [],
            rowCount: -1,
            pagination: DEFAULT_PAGINATION
        };
    }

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

    audit.attributes?.forEach(attribute => {
        groups.push({
            groupId: `attribute-${attribute.id}`,
            headerName: attribute.name,
            children: [{
                field: createFieldId(attribute, 'current')
            }, {
                field: createFieldId(attribute, 'from')
            }, {
                field: createFieldId(attribute, 'to')
            }],
        });

        columns.push(
            createColumn(attribute, 'current', 'Current', blue[600]),
            createColumn(attribute, 'from', 'From', red[600]),
            createColumn(attribute, 'to', 'To', green[600])
        );
    });

    return {
        columns: columns,
        groups: groups,
        rows: audit.entries?.content?.map(entity => {
            const row = {
                id: entity.id,
                entityId: entity.entityId,
                pendingEntityId: entity.pendingEntityId
            };

            audit.attributes?.forEach(attribute => {
                const changesItem = entity.changes?.find(changesItem => parseInt(changesItem.attributeId) === attribute.id);

                row[createFieldId(attribute, 'current')] = changesItem?.current;
                row[createFieldId(attribute, 'from')] = changesItem?.from;
                row[createFieldId(attribute, 'to')] = changesItem?.to;
            });

            return row;
        }) || [],
        rowCount: audit.entries?.pagination?.total || -1,
        pagination: {
            page: audit.entries?.pagination?.page || DEFAULT_PAGINATION.page,
            pageSize: audit.entries?.pagination?.rowsPerPage || DEFAULT_PAGINATION.pageSize
        }
    };
};

export default createTableModel;