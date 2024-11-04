import attributeFrontendTypeUtils from '../../../../views/entity/attribute/utils/frontendType';

const prepareEntityTabContentItemValueAfterSave = (
    changedAttribute = {}
) => {
    if (changedAttribute.type === attributeFrontendTypeUtils.TYPES.TABLE.id && changedAttribute.value) {
        const newValue = JSON.parse(JSON.stringify(changedAttribute.value));
        delete newValue.vbrActions;

        return newValue;
    }

    if (changedAttribute.type === attributeFrontendTypeUtils.TYPES.FILE.id && changedAttribute.value) {
        const newValue = JSON.parse(JSON.stringify(changedAttribute.value));
        delete newValue.base64;

        return newValue;
    }

    return changedAttribute.value;
};

const prepareEntityTabContentItemAfterSave = (
    contentItem = {},
    changedAttributes = {},
    tabDataToReload = {}
) => {
    if (tabDataToReload.hasOwnProperty(contentItem.path)) {
        return tabDataToReload[contentItem.path];
    }

    if (changedAttributes.hasOwnProperty(contentItem.path)) {
        const changedAttribute = changedAttributes[contentItem.path];

        return {
            ...contentItem,
            value: prepareEntityTabContentItemValueAfterSave(changedAttribute)
        };
    }

    return contentItem;
};

const prepareEntityTabAfterSave = (
    tab = {},
    changedAttributes = {},
    dataToReload = {}
) => ({
    ...tab,
    content: (tab.content || []).map(contentItem => prepareEntityTabContentItemAfterSave(contentItem, changedAttributes, dataToReload))
});

const prepareEntityAfterSave = (
    entity = {},
    changedAttributes = {},
    dataToReload = {}
) => ({
    ...entity,
    tabs: (entity.tabs || []).map(tab => prepareEntityTabAfterSave(tab, changedAttributes, dataToReload[tab.id] || {}))
});

const utils = {
    prepareEntityAfterSave
};

export default utils;