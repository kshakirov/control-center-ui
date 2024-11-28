import {
    useState,
    useEffect,
    useMemo,
    useCallback
} from 'react';

import {
    styled
} from '@mui/material/styles';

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

import Autocomplete  from '../../common/Autocomplete';
import SimpleList from '../../common/simpleList/SimpleList';

const ConstraintsWrapper = styled('div')(() => ({
    display: 'flex',
    alignItems: 'center'
}));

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
            width: 130,
            renderCell: ({ id, formattedValue }) => <Link to={createUrl(`/attributes/${id}`, entityTypeId)}>{formattedValue}</Link>
        },
        {
            field: 'name',
            headerName: 'Name',
            minWidth: 150,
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
            renderCell: ({ value }) => <ConstraintsWrapper>
                {value.indexed && <Tooltip title="Indexed"><StorageIcon fontSize="small" /></Tooltip>}
                {value.unique && <Tooltip title="Unique"><StarRateIcon fontSize="small" /></Tooltip>}
                {value.required && <Tooltip title="Required"><PriorityHighIcon fontSize="small" /></Tooltip>}
                {value.readOnly && <Tooltip title="Read-Only"><VisibilityIcon fontSize="small" /></Tooltip>}
            </ConstraintsWrapper>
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

export default function Attributes({
    breadcrumbs = [],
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
        axios.get('/entity-types/shorten')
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

    return <SimpleList
        loading={entityTypesLoading || attributesLoading}
        columns={columns}
        rows={attributes}
        breadcrumbs={breadcrumbs}
        newUrl={createUrl('attributes/new', entityTypeId)}
        newEntity="Attribute"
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