import axios from 'axios';

import {
    MODE
} from '../../../../views/syncModule/onlineLogs/OnlineLogs';

const DEFAULT = {
    operations: [],
    lists: []
};

const updateListDataItem = (listDataItem, dataItem, updated) => {
    listDataItem.name = dataItem.parentOperationName || 'Unknown';
    listDataItem.operationId = dataItem.parentOperationId > 0 ? dataItem.parentOperationId : undefined;

    if (dataItem.id) {
        listDataItem.lastOperationId = dataItem.id;
        listDataItem.lastOperationRealId = dataItem.operationId > 0 ? dataItem.operationId : undefined;
        listDataItem.lastOperationName = dataItem.name;
    }

    listDataItem.updated = updated;
    listDataItem.status = dataItem.parentStatus || 'processing';

    return listDataItem;
};

const process = (
    logs = DEFAULT,
    newData = undefined
) => {
    if (!newData) {
        return logs;
    }

    if (Array.isArray(newData)) {
        const newDataToAdd = new Map();
        const newListDataToAdd = new Map();

        newData.forEach(newDataItem => {
            if (newDataItem.id) {
                newDataToAdd.set(newDataItem.id, newDataItem);
            }

            if (newDataItem.parentId) {
                let newListDataItem = newListDataToAdd.has(newDataItem.parentId) ? newListDataToAdd.get(newDataItem.parentId) : {
                    id: newDataItem.parentId
                };

                const newDataItemUpdated = newDataItem.parentStarted || newDataItem.started || Date.now();
                if (!newListDataItem.updated || newDataItemUpdated > newListDataItem.updated) {
                    newListDataItem = updateListDataItem(newListDataItem, newDataItem, newDataItemUpdated);
                }

                newListDataToAdd.set(newDataItem.parentId, newListDataItem);
            }
        });

        return {
            operations: newDataToAdd.size > 0 ? logs.operations.filter(log => !newDataToAdd.has(log.id)).concat(Array.from(newDataToAdd.values())) : logs.operations,
            lists: newListDataToAdd.size > 0 ? logs.lists.filter(log => !newListDataToAdd.has(log.id)).concat(Array.from(newListDataToAdd.values())) : logs.lists
        };
    }

    return {
        operations: newData.id ? logs.operations.filter(log => log.id !== newData.id).concat(newData) : logs.operations,
        lists: newData.parentId ? logs.lists.filter(log => log.id !== newData.parentId).concat(updateListDataItem({
            id: newData.parentId
        }, newData, newData.parentStarted || newData.started || Date.now())) : logs.lists
    };
};

const refresh = (
    mode = MODE.OPERATIONS,
    logs = DEFAULT
) => mode === MODE.OPERATIONS ? ({
    ...logs,
    operations: []
}) : ({
    ...logs,
    lists: []
});

const processAction = (
    mode = MODE.OPERATIONS,
    action,
    log
) => {
    const baseUrl = mode === MODE.OPERATIONS ? `/operations/${log.operationId}` : `/operations/${log.operationId}/list`;

    const data = mode === MODE.OPERATIONS ? {
        pid: log.id,
        operationId: log.operationId
    } : {
        operationListPid: log.id
    };

    return axios.post(`${baseUrl}/${action}`, data)
        .then(({
            data
        }) => data);
};

const utils = {
    DEFAULT,
    process,
    refresh,
    processAction
};

export default utils;