const ROWS_PER_PAGE_OPTIONS = [10, 25, 50, 100];

const DEFAULT = {
    page: 0,
    rowsPerPage: ROWS_PER_PAGE_OPTIONS[0],
    total: 0
};

const DEFAULT_ON_CHANGE = () => {};

const calculateMaxPage = (
    pagination = DEFAULT
) => pagination.total > 0 ? Math.ceil(pagination.total / pagination.rowsPerPage) - 1 : 0;

const utils = {
    ROWS_PER_PAGE_OPTIONS,
    DEFAULT,
    DEFAULT_ON_CHANGE,
    calculateMaxPage
};

export default utils;