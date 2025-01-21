import moment from 'moment';

import 'moment/min/locales';

import localeUtils from './locale';

const initLocale = () => {
    const momentAvailableLocales = moment.locales();
    
    const bestLocale = localeUtils.getAvailable({
        codeOnly: true
    }).find(localeCode => momentAvailableLocales.includes(localeCode));
    
    return moment.locale(bestLocale);
};

const now = () => moment().local();

const UNIX_START_DATE = moment.utc('1970-01-01', 'YYYY-MM-DD').local();

const parse = value => {
    if (!value) {
        return undefined;
    }

    return moment(value).local();
};

const valueOf = value => {
    if (!value) {
        return undefined;
    }

    return value.valueOf();
};

const formatDate = value => {
    const date = parse(value);
    if (!date) {
        return '';
    }

    return date.format('L');
};

const formatDateTime = value => {
    const dateTime = parse(value);
    if (!dateTime) {
        return '';
    }

    return `${dateTime.format('L')} ${dateTime.format('LTS')}`;
};

const utils = {
    UNIX_START_DATE,
    now,
    parse,
    valueOf,
    formatDate,
    formatDateTime
};

initLocale();

export default utils;