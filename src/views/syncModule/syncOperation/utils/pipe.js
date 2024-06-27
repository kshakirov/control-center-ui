const DIRECTIONS = {
    IMPORT: {
        id: 'import',
        name: 'Import'
    },
    EXPORT: {
        id: 'export',
        name: 'Export'
    }
};

const getOneById = (
    pipes = [],
    id = -1
) => id >= 0 ? pipes.find(pipe => pipe.id === id) : undefined;

const utils = {
    DIRECTIONS,
    getOneById
};

export default utils;