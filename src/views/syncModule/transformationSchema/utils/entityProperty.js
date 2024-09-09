const TYPES = {
    UUID: {
        id: 'uuid',
        name: 'UUID'
    },
    DELETED: {
        id: 'deleted',
        name: 'Deleted'
    },
    VERSION: {
        id: 'version',
        name: 'Version'
    },
    CREATED_DATE: {
        id: 'createdDate',
        name: 'Created date'
    },
    LAST_MODIFIED_DATE: {
        id: 'lastModified',
        name: 'Last modified date'
    },
    NAME: {
        id: 'name',
        name: 'Name'
    }
};

const TYPES_AS_MAP = Object.values(TYPES).reduce((result, type) => {
    result.set(type.id, type);
    return result;
}, new Map());

const findById = id => TYPES_AS_MAP.get(id);

const search = (
    typeId,
    searchText = ''
) => {
    if (!typeId) {
        return false;
    }

    return findById(typeId)?.name?.toLowerCase()?.includes(searchText);
};

const utils = {
    TYPES,
    findById,
    search
};

export default utils;