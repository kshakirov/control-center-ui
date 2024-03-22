import roleUtils from './role';
import shareUtils from './share';

const createUnsavedAttributeSet = (
    attributeSet = {}
) => {
    return JSON.parse(JSON.stringify(attributeSet));
};

const createAttributeSet = (
    unsavedAttributeSet = {}
) => {
    const attributeSet = JSON.parse(JSON.stringify(unsavedAttributeSet));

    if (attributeSet.role === roleUtils.ROLES.INDEX.id) {
        attributeSet.constraints = {
            ...(attributeSet.constraints || {}),
            unique: true // Always true for index role
        };
    } else if (attributeSet.constraints) {
        delete attributeSet.constraints.unique;
    }

    if (attributeSet.attributeChains) {
        attributeSet.attributeChains = attributeSet.attributeChains.map(attributeChain => ({
            id: attributeChain.id,
            chain: (attributeChain.chain || []).map(attributeChainItem => attributeChainItem.attributeId)
        }));
    }

    return attributeSet;
};

const normalizeProperties = (
    attributeSet = {},
    // metadata = {}
) => {
    !attributeSet.name && (attributeSet.name = '');
    (!attributeSet.version || attributeSet.version < 0) && (attributeSet.version = 0);
    !attributeSet.role && (attributeSet.role = roleUtils.ROLES.BASE_SEARCH.id);
    (!attributeSet.order || attributeSet.order < 0) && (attributeSet.order = 0);

    const view = attributeSet.role === roleUtils.ROLES.ENTITY_CATALOG_VIEW.id || attributeSet.role === roleUtils.ROLES.ENTITY_DETAILS_TABS_COLLECTION.id;
    if (view) {
        !attributeSet.shareMode && (attributeSet.shareMode = shareUtils.MODES.PUBLIC.id);
        !attributeSet.hasOwnProperty('isDefault') && (attributeSet.isDefault = false);
    } else {
        delete attributeSet.shareMode;
        delete attributeSet.isDefault;
    }

    if (attributeSet.role === roleUtils.ROLES.ENTITY_DETAILS_TABS_COLLECTION.id) {
        !attributeSet.tabIds && (attributeSet.tabIds = []);
        !attributeSet.filterIds && (attributeSet.filterIds = []);
    } else {
        delete attributeSet.tabIds;
        delete attributeSet.filterIds;
    }
    
    return attributeSet;
};

const validate = (
    attributeSet = {}
) => {
    const result = {};

    !attributeSet.name && (result.name = 'Name is required');
    !attributeSet.version && attributeSet.version < 0 && (result.version = 'Version is invalid. Must be equal to or greater than 0');
    !attributeSet.role && (result.role = 'Role is required');
    !attributeSet.order && attributeSet.order < 0 && (result.order = 'Order is invalid. Must be equal to or greater than 0');

    return result;
};

const utils = {
    createUnsavedAttributeSet,
    createAttributeSet,
    normalizeProperties,
    validate
};

export default utils;