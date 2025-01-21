import {
    useMemo
} from 'react';

import {
    Typography
} from '@mui/material';

import dateUtils from '../../../utils/date';

import filterUtils from '../utils/filter';

export default function FilterDateValue({
    filter = {}
}) {
    const formatted = useMemo(() => {
        if (filter.operator === filterUtils.OPERATORS.HAS_VALUE.id) {
            return filterUtils.OPERATORS.HAS_VALUE.name;
        }

        if (filter.operator === filterUtils.OPERATORS.NO_VALUE.id) {
            return filterUtils.OPERATORS.NO_VALUE.name;
        }

        if (!filter.value?.from || !filter.value?.to) {
            return '';
        }

        const from = dateUtils.parse(filter.value.from);
        const to = dateUtils.parse(filter.value.to);

        if (from.diff(to, 'days') === 0) {
            return dateUtils.formatDate(from);
        }

        return `${dateUtils.formatDate(from)} - ${dateUtils.formatDate(to)}`;
    }, [filter.operator, filter.value?.from, filter.value?.to]);

    return <Typography noWrap flex={1}>{formatted}</Typography>;
};