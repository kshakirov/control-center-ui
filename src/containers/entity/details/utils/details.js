import attributeFrontendTypeUtils from '../../../../views/entity/attribute/utils/frontendType';

const parseDownloadResponse = response => {
    let fileName = 'download';

    const contentDisposition = response.headers.get('content-disposition');
    if (contentDisposition && contentDisposition.indexOf('attachment') !== -1) {
        const matches = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(contentDisposition);
        if (matches != null && matches[1]) {
            fileName = matches[1].replace(/['"]/g, '');
        }
    }

    return {
        data: response.data,
        fileName: fileName
    };
};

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
    prepareEntityAfterSave,
    parseDownloadResponse
};

export default utils;