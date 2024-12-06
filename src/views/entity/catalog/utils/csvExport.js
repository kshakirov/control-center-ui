const TYPES = {
    SELECTED: 'selected',
    FILTERS: 'filters'
};

const columnsToMappings = (
    columns = []
) => [
    {
        path: 'id',
        name: 'Id',
        output: 'Id',
        export: true
    }
].concat(columns.map(column => ({
    path: column.path,
    name: column.name,
    output: column.name,
    export: true
})));

const prepareRequest = (
    type = TYPES.SELECTED,
    batchSize = 100,
    mappings = [],
    filters = {},
    selectedIds = new Set()
) => {
    const result = {
        batchSize,
        mappings: mappings
            .filter(mapping => mapping.export)
            .map(mapping => ({
                path: mapping.path,
                output: mapping.output
            }))
    };

    if (type === TYPES.SELECTED) {
        result.ids = Array.from(selectedIds);
    } else {
        result.filters = filters;
    }
    
    return result;
};

const utils = {
    TYPES,
    columnsToMappings,
    prepareRequest
};

export default utils;