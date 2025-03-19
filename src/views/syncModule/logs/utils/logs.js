import axios from 'axios';
import moment from 'moment';

const resolveEnumId2Name = (values, id) => values.find(vid => vid.id === id)?.name;

const resolveUnixtimeRange2String = value => `${moment(value.from).format('MM/DD/YY')} - ${moment(value.to).format('MM/DD/YY')}`;

const resolveOperationStatusValue = value => {
    if (!value) {
        return '-';
    }

    const parameters = [];

    if (value.completed) {
        const completedParameters = [];
        
        value.finished && (completedParameters.push('finished'));
        value.stopped && (completedParameters.push('stopped'));

        parameters.push(completedParameters.length > 0 ? `completed (${completedParameters.join(', ')})` : 'completed');
    }

    value.notCompleted && (parameters.push('not completed'));
    
    value.hasErrors && (parameters.push('with errors'));
    value.hasNoErrors && (parameters.push('without errors'));
    
    value.requiredApproval && (parameters.push('require approval'));
    value.notRequiredApproval && (parameters.push('not require approval'));

    return parameters.join(', ');
};

const collectSearchCriterias = table => table.columnHeaders
    .filter(columnHeader => columnHeader.hasOwnProperty("search"))
    .map(columnHeader => {
        if (columnHeader.type.name === 'enum') {
            return {
                id: columnHeader.id,
                msg: `${columnHeader.name} ${columnHeader.search.operator} ${resolveEnumId2Name(columnHeader.type.values, columnHeader.search.value)}`, 
            };
        }

        if (columnHeader.type.name === 'unixtime') {
            return {
                id: columnHeader.id,
                msg: `${columnHeader.name} ${columnHeader.search.operator} ${resolveUnixtimeRange2String(columnHeader.search.value)}`
            };
        }

        if (columnHeader.type.name === 'operation_status') {
            return {
                id: columnHeader.id,
                msg: `${columnHeader.name}: ${resolveOperationStatusValue(columnHeader.search.value)}`
            };
        }

        return {
            id: columnHeader.id,
            msg: `${columnHeader.name} ${columnHeader.search.operator} ${columnHeader.search.value}`
        };
    });

const prepareRequest = table => ({
    ...table,
    rows: []
});

const search = (url, table, columnId, searchOperator, searchValue) => {
    const request = prepareRequest(table);
    request.pagination.page = 0;

    request.columnHeaders = table.columnHeaders.map(columnHeader => {
        if (columnHeader.id === columnId) {
            if (columnHeader.hasOwnProperty("search")) {
                columnHeader.search.value = searchValue;
                columnHeader.search.operator = searchOperator;
            } else {
                columnHeader.search = {
                    value: searchValue,
                    operator: searchOperator
                };
            }
            
            return columnHeader;
        } else {
            return columnHeader;
        }
    });

    return axios.post(url, request)
        .then(({
            data
        }) => data);
};

const refresh = (url, table) => {
    const request = prepareRequest(table);
    request.pagination.page = 0;

    return axios.post(url, table)
        .then(({
            data
        }) => data);
};

const removeSearchCriteria = (url, table, searchCriteriaId) => {
    const request = prepareRequest(table);

    request.pagination.page = 0;
    request.columnHeaders = table.columnHeaders.map(ch => {
        if (ch.id === searchCriteriaId) {
            delete ch.search;
        }

        return ch;
    });

    return axios.post(url, table)
        .then(({
            data
        }) => data);
};

const utils = {
    collectSearchCriterias,
    search,
    refresh,
    removeSearchCriteria
};

export default utils;