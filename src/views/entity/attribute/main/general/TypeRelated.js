import {
    useMemo
} from 'react';

import {
    Button
} from '@mui/material';

import VALUE_TYPES from '../../utils/valueTypes';
import ARRAY_DATA_TYPES from '../../utils/arrayDataTypes';
import vbrUtils from '../../utils/vbr';

import SingleSelect from '../../../../common/SingleSelect';

const ARRAY_DATA_TYPES_AS_MENU_ITEMS = Object.values(ARRAY_DATA_TYPES);

const renderVBRReferencedAttributeHelper = (
    vbrAvailableEntityTypes = [],
    validationState = {},
    onTabChange = () => {}
) => {
    if (!vbrAvailableEntityTypes.length) {
        return <>
            <span>No entity types could be found that reference the entity types you selected. You can change them on the </span>
            <Button size="small" onClick={() => onTabChange('entity-types')}>Entity types</Button>
            <span> tab</span>
        </>;
    }

    return !!validationState.vbrReferencedAttribute ? validationState.vbrReferencedAttribute : undefined;
};

export default function TypeRelated({
    loading = false,
    disabled = false,
    attribute = {},
    entityTypes = [],
    vbrEntityTypes = {},
    validationState = {},
    onChange = () => {},
    onTabChange = () => {}
}) {
    const arrayType = attribute.type === VALUE_TYPES.ARRAY.id;
    const arrayOfReferencesType = arrayType && attribute.arrayDataType === ARRAY_DATA_TYPES.REFERENCE.id;

    const vbrAvailableEntityTypes = useMemo(
        () => vbrUtils.getAvailableEntityTypes(attribute.entityTypeIds, vbrEntityTypes),
        [attribute.entityTypeIds, vbrEntityTypes]);

    const vbrAvailableEntityTypeAttributes = useMemo(
        () => attribute.type === VALUE_TYPES.VIRTUAL_BACK_REFERENCE.id ? vbrUtils.getAvailableEntityTypeAttributes(
            vbrAvailableEntityTypes, attribute.referencedEntityTypeId) : [],
        [attribute.type, vbrAvailableEntityTypes, attribute.referencedEntityTypeId]);

    const vbrReferencedAttributeHelper = useMemo(
        () => attribute.type === VALUE_TYPES.VIRTUAL_BACK_REFERENCE.id ?
            renderVBRReferencedAttributeHelper(vbrAvailableEntityTypes, validationState, onTabChange) : undefined,
        [attribute.type, vbrAvailableEntityTypes, validationState, onTabChange]);

    return <>
        {arrayType && <SingleSelect
            id="attribute-array-data-type"
            label="Array data type"
            loading={loading}
            disabled={disabled}
            error={!!validationState.arrayDataType}
            helper={validationState.arrayDataType}
            menuItems={ARRAY_DATA_TYPES_AS_MENU_ITEMS}
            value={attribute.arrayDataType}
            onChange={arrayDataType => onChange({
                arrayDataType: arrayDataType
            })} />}
        {(attribute.type === VALUE_TYPES.REFERENCE.id || arrayOfReferencesType) && <SingleSelect
            id="attribute-referenced-entity-type"
            label="Referenced entity type"
            loading={loading}
            disabled={disabled}
            error={!!validationState.referencedEntityType}
            helper={validationState.referencedEntityType}
            menuItems={entityTypes}
            value={attribute.referencedEntityTypeId}
            onChange={referencedEntityTypeId => onChange({
                referencedEntityTypeId: referencedEntityTypeId
            })} />}
        {attribute.type === VALUE_TYPES.VIRTUAL_BACK_REFERENCE.id && <>
            <SingleSelect
                id="attribute-vbr-referenced-entity-type"
                label="Referenced entity type"
                loading={loading}
                disabled={disabled}
                error={!!vbrReferencedAttributeHelper}
                helper={vbrReferencedAttributeHelper}
                menuItems={vbrAvailableEntityTypes}
                value={attribute.referencedEntityTypeId}
                onChange={referencedEntityTypeId => onChange({
                    referencedEntityTypeId: referencedEntityTypeId
                })} />
            <SingleSelect
                id="attribute-vbr-referenced-attribute-id"
                label="Referenced attribute"
                loading={loading}
                disabled={disabled}
                error={!!validationState.vbrReferencedAttribute}
                helper={validationState.vbrReferencedAttribute}
                menuItems={vbrAvailableEntityTypeAttributes}
                value={attribute.referencedAttributeId}
                onChange={referencedAttributeId => onChange({
                    referencedAttributeId: referencedAttributeId
                })} />
        </>}
    </>;
}