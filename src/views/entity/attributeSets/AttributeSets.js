import {
    useMemo,
    useCallback
} from 'react';

import {
    Badge,
    Tooltip
} from '@mui/material';

import {
    Link
} from 'react-router-dom';

import Autocomplete from '../../common/Autocomplete';
import DataList, {
    utils as dataListUtils
} from '../../container/DataList';

import roleUtils from '../attributeSet/utils/role';

const ALL_ENTITY_TYPE = {
    id: -1,
    name: 'All'
};

const createUrl = (urlBase, entityTypeId, edit = false) => {
    if (entityTypeId === ALL_ENTITY_TYPE.id) {
        return edit ? urlBase : undefined; // Ignore new for ALL entity type
    }

    return urlBase + '?entityTypeId=' + entityTypeId;
};

const createColumns = entityTypeId => {
    return [
        {
            field: 'id',
            headerName: 'ID',
            width: 130,
            renderCell: ({ id, formattedValue }) => <Link to={createUrl(`/attribute-sets/${id}`, entityTypeId, true)}>{formattedValue}</Link>
        },
        {
            field: 'name',
            headerName: 'Name',
            minWidth: 250,
            renderCell: ({ id, formattedValue }) => <Link to={createUrl(`/attribute-sets/${id}`, entityTypeId, true)}>{formattedValue}</Link>
        },
        {
            field: 'role',
            headerName: 'Role',
            width: 250,
            valueFormatter: ({ value }) => roleUtils.findById(value)?.name || value,
            renderCell: ({ formattedValue, row }) => {
                const filtersCount = row.filtersCount || 0;
                if (filtersCount > 0) {
                    return <Tooltip arrow title={`${filtersCount} filter(s) enabled`}>
                        <Badge color="warning" badgeContent={filtersCount}>{formattedValue}</Badge>
                    </Tooltip>;
                }

                return formattedValue;
            }
        },
        {
            type: dataListUtils.column.TYPES.BOOLEAN,
            field: 'isDefault',
            headerName: 'Default',
            width: 130
        },
        {
            type: dataListUtils.column.TYPES.NUMBER,
            field: 'order',
            headerName: 'Order',
            width: 130
        },
        {
            field: 'entityTypes',
            headerName: 'Entity types',
            width: 250,
            valueGetter: ({ value }) => value?.map(v => v.name || v.id) || [],
            valueFormatter: ({ value }) => value?.join(', ')
        }
    ];
};

export {
    ALL_ENTITY_TYPE
};

export default function AttributeSets({
    title = 'Attribute Sets',
    menu,
    favoriteContext,
    entityTypesLoading = false,
    attributeSetsLoading = false,
    entityTypes = [],
    attributeSets = [],
    entityTypeId = ALL_ENTITY_TYPE.id,
    onEntityTypeIdChange = () => {}
}) {
    const columns = useMemo(() => createColumns(entityTypeId), [entityTypeId]);

    const entityTypeItems = useMemo(() => [
        ALL_ENTITY_TYPE,
        ...entityTypes
    ], [entityTypes]);

    const updateEntityTypeId = useCallback(
        newEntityTypeId => onEntityTypeIdChange && onEntityTypeIdChange(newEntityTypeId), [onEntityTypeIdChange]);

    return <DataList
        title={title}
        menu={menu}
        favoriteContext={favoriteContext}
        loading={entityTypesLoading || attributeSetsLoading}
        columns={columns}
        rows={attributeSets}
        newUrl={createUrl('attribute-sets/new', entityTypeId)}
        newEntity="Attribute Set"
        slots={({
            topComponents: {
                left: entityTypesLoading ? [] : [
                    <Autocomplete
                        key="entity-type"
                        id="entity-type"
                        size="small"
                        label="Entity type"
                        value={entityTypeId}
                        options={entityTypeItems}
                        onChange={entityTypeId => updateEntityTypeId(entityTypeId)} />
                ]
            }
        })} />;
};