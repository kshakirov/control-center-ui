import {
    useState,
    useEffect,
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

import axios from 'axios';

import Autocomplete from '../../common/Autocomplete';
import SimpleList, {
    utils as simpleListUtils
} from '../../common/simpleList/SimpleList';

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
            type: simpleListUtils.column.TYPES.NUMBER,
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
    breadcrumbs = [],
    defaultEntityTypeId = ALL_ENTITY_TYPE.id,
    onEntityTypeIdChange = () => {}
}) {
    const [entityTypesLoading, setEntityTypesLoading] = useState(true);
    const [entityTypes, setEntityTypes] = useState([]);

    const [attributeSetsLoading, setAttributeSetsLoading] = useState(true);
    const [attributeSets, setAttributeSets] = useState([]);

    const [initialEntityTypeId] = useState(
        () => defaultEntityTypeId && !isNaN(defaultEntityTypeId) ? defaultEntityTypeId : ALL_ENTITY_TYPE.id);
    const [entityTypeId, setEntityTypeId] = useState(initialEntityTypeId);

    const entityTypeItems = useMemo(() => [
        ALL_ENTITY_TYPE,
        ...entityTypes
    ], [entityTypes]);

    const columns = useMemo(() => createColumns(entityTypeId), [entityTypeId]);

    const updateEntityTypeId = useCallback(newEntityTypeId => {
        setEntityTypeId(newEntityTypeId);
        onEntityTypeIdChange && onEntityTypeIdChange(newEntityTypeId);
    }, [onEntityTypeIdChange]);

    useEffect(() => {
        setEntityTypesLoading(true);
        axios.get('/entity-types/shorten')
            .then(res => setEntityTypes(res.data))
            .catch(e => console.log(e))
            .finally(() => setEntityTypesLoading(false));
    }, []);

    useEffect(() => {
        setAttributeSetsLoading(true);
        axios.get(entityTypeId !== ALL_ENTITY_TYPE.id ? `/attributeSets/entity-type/${entityTypeId}` : '/attributeSets')
            .then(res => setAttributeSets(res.data))
            .catch(e => console.log(e))
            .finally(() => setAttributeSetsLoading(false));
    }, [entityTypeId]);

    return <SimpleList
        loading={entityTypesLoading || attributeSetsLoading}
        columns={columns}
        rows={attributeSets}
        breadcrumbs={breadcrumbs}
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
                        defaultValue={initialEntityTypeId}
                        options={entityTypeItems}
                        onChange={entityTypeId => updateEntityTypeId(entityTypeId)} />
                ]
            }
        })} />;
};