import moment from 'moment';

const now = () => moment().local();

const UNIX_START_DATE = now().year(1970).dayOfYear(1).startOf('day');

const parse = value => {
    if (!value) {
        return undefined;
    }

    return moment(value).local();
};

const DATE_TIME_FORMAT = 'YYYY-MM-DD HH:mm:ss';

const formatDateTime = value => parse(value)?.format(DATE_TIME_FORMAT) || '';

const utils = {
    UNIX_START_DATE,
    DATE_TIME_FORMAT,
    now,
    parse,
    formatDateTime
};

export default utils;