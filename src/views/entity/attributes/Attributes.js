import {
    useState,
    useEffect,
    useMemo,
    useCallback
} from 'react';

import {
    Link
} from 'react-router-dom';

import axios from 'axios';

import {
    Tooltip
} from '@mui/material';

import StorageIcon from '@mui/icons-material/Storage';
import StarRateIcon from '@mui/icons-material/StarRate';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import VisibilityIcon from '@mui/icons-material/Visibility';

import SingleSelect  from '../../common/SingleSelect';
import DataGridWrapper from '../../common/simpleList/DataGridWrapper';

const ALL_ENTITY_TYPE = {
    id: -1,
    name: 'All'
};

const createUrl = (urlBase, entityTypeId) => {
    if (entityTypeId !== ALL_ENTITY_TYPE.id) {
        return urlBase + '?entityTypeId=' + entityTypeId;
    }

    return urlBase;
};

const createColumns = entityTypeId => {
    return [
        {
            field: 'id',
            headerName: 'ID',
            width: 90,
            renderCell: ({ id, formattedValue }) => <Link to={createUrl(`/attributes/${id}`, entityTypeId)}>{formattedValue}</Link>
        },
        {
            field: 'name',
            headerName: 'Name',
            width: 150,
            renderCell: ({ id, formattedValue }) => <Link to={createUrl(`/attributes/${id}`, entityTypeId)}>{formattedValue}</Link>
        },
        {
            field: 'type',
            headerName: 'Type',
            width: 130
        },
        {
            field: 'frontend',
            headerName: 'Frontend',
            width: 130
        },
        {
            field: 'constraints',
            headerName: 'Constraints',
            width: 120,
            filterable: false,
            sortable: false,
            renderCell: ({ value }) => <>
                {value.indexed && <Tooltip title="Indexed"><StorageIcon /></Tooltip>}
                {value.unique && <Tooltip title="Unique"><StarRateIcon /></Tooltip>}
                {value.required && <Tooltip title="Required"><PriorityHighIcon /></Tooltip>}
                {value.readOnly && <Tooltip title="Read-Only"><VisibilityIcon /></Tooltip>}
            </>
        },
        {
            field: 'entityTypes',
            headerName: 'Entity types',
            width: 250,
            valueGetter: ({ value }) => {
                if (!value?.length) {
                    return value;
                }
                
                return value.map(v => v.name || v.id);
            },
            valueFormatter: ({ value }) => {
                if (!value?.length) {
                    return '';
                }
    
                return value.join(', ');
              }
        }
    ];
};

export {
    ALL_ENTITY_TYPE
};

export default function Attributes({
    defaultEntityTypeId = ALL_ENTITY_TYPE.id,
    onEntityTypeIdChange = () => {}
}) {
    const [entityTypesLoading, setEntityTypesLoading] = useState(true);
    const [entityTypes, setEntityTypes] = useState([]);

    const [attributesLoading, setAttributesLoading] = useState(true);
    const [attributes, setAttributes] = useState([]);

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
        axios.get('/entity-types')
            .then(res => setEntityTypes(res.data))
            .catch(e => console.log(e))
            .finally(() => setEntityTypesLoading(false));
    }, []);

    useEffect(() => {
        setAttributesLoading(true);
        axios.get(entityTypeId !== ALL_ENTITY_TYPE.id ? `/attributes/entity-type/${entityTypeId}` : '/attributes')
            .then(res => setAttributes(res.data))
            .catch(e => console.log(e))
            .finally(() => setAttributesLoading(false));
    }, [entityTypeId]);

    return <DataGridWrapper
        loading={entityTypesLoading || attributesLoading}
        columns={columns}
        rows={attributes}
        breadcrumbs={["Attributes"]}
        newUrl={createUrl('attributes/new', entityTypeId)}
        newEntity="Attribute"
        slots={({
            topComponents: {
                left: entityTypesLoading ? [] : [
                    <SingleSelect
                        key="entity-type"
                        id="entity-type"
                        label="Entity type"
                        defaultValue={initialEntityTypeId}
                        menuItems={entityTypeItems}
                        onChange={entityTypeId => updateEntityTypeId(entityTypeId)} />
                ]
            }
        })} />;
};