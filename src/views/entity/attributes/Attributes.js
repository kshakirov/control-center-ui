import {
    useMemo,
    useCallback
} from 'react';

import {
    Link
} from 'react-router-dom';

import Autocomplete  from '../../common/Autocomplete';
import DataList, {
    utils as dataListUtils
} from '../../container/DataList';

import UploadEnumsFromCSVFile from './UploadEnumsFromCSVFile';

import attributeValueTypeUtils from '../attribute/utils/valueType';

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
            type: dataListUtils.column.TYPES.BOOLEAN,
            field: 'constraints.indexed',
            headerName: 'Indexed',
            width: 130
        },
        {
            type: dataListUtils.column.TYPES.BOOLEAN,
            field: 'constraints.unique',
            headerName: 'Unique',
            width: 130
        },
        {
            type: dataListUtils.column.TYPES.BOOLEAN,
            field: 'constraints.required',
            headerName: 'Required',
            width: 130
        },
        {
            type: dataListUtils.column.TYPES.BOOLEAN,
            field: 'constraints.readOnly',
            headerName: 'Read only',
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

const DEFAULT_CALLBACK = () => {};

export default function Attributes({
    title = 'Attributes',
    menu,
    favoriteContext,
    entityTypesLoading = false,
    attributesLoading = false,
    entityTypes = [],
    attributes = [],
    entityTypeId = ALL_ENTITY_TYPE.id,
    onEntityTypeIdChange = DEFAULT_CALLBACK,
    onUpdateAttributeEnums = DEFAULT_CALLBACK
}) {
    const columns = useMemo(() => createColumns(entityTypeId), [entityTypeId]);

    const entityTypeItems = useMemo(() => [
        ALL_ENTITY_TYPE,
        ...entityTypes
    ], [entityTypes]);

    const enumAttributes = useMemo(() => attributes.filter(attribute => attribute.type === attributeValueTypeUtils.TYPES.ENUM.id), [attributes]);

    const updateEntityTypeId = useCallback(
        newEntityTypeId => onEntityTypeIdChange && onEntityTypeIdChange(newEntityTypeId), [onEntityTypeIdChange]);

    const uploadEnumsFromCSVFile = useCallback(onUpdateAttributeEnums, [onUpdateAttributeEnums]);

    return <DataList
        title={title}
        menu={menu}
        favoriteContext={favoriteContext}
        loading={entityTypesLoading || attributesLoading}
        columns={columns}
        rows={attributes}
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
                        value={entityTypeId}
                        options={entityTypeItems}
                        onChange={updateEntityTypeId} />
                ],
                right: [
                    <UploadEnumsFromCSVFile
                        key="upload-enums-from-csv-file"
                        disabled={attributesLoading || enumAttributes.length === 0}
                        attributes={enumAttributes}
                        onApply={uploadEnumsFromCSVFile} />
                ]
            }
        })} />;
};