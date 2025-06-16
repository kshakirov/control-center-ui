import {
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import DataList, {
    utils as dataListUtils
} from '../../container/DataList';

import languageUtils from '../converter/utils/language';
import typeUtils from '../converter/utils/type';

const LANGUAGES_AS_OPTIONS = Object.values(languageUtils.LANGUAGES);
const TYPES_AS_OPTIONS = Object.values(typeUtils.TYPES);

const createColumns = () => {
    return [
        {
            field: 'id',
            headerName: 'ID',
            width: 130,
            renderCell: ({ id, formattedValue }) => <Link to={`/converters/${id}`}>{formattedValue}</Link>
        },
        {
            field: 'name',
            headerName: 'Name',
            minWidth: 250,
            renderCell: ({ id, formattedValue }) => <Link to={`/converters/${id}`}>{formattedValue}</Link>
        },
        {
            type: dataListUtils.column.TYPES.SINGLE_SELECT,
            field: 'language',
            headerName: 'Language',
            width: 250,
            valueOptions: LANGUAGES_AS_OPTIONS,
            getOptionValue: language => language?.id,
            getOptionLabel: language => language?.name
        },
        {
            type: dataListUtils.column.TYPES.SINGLE_SELECT,
            field: 'type',
            headerName: 'Type',
            width: 250,
            valueOptions: TYPES_AS_OPTIONS,
            getOptionValue: type => type?.id,
            getOptionLabel: type => type?.name
        }
    ];
};

export default function Converters({
    title = 'Converters',
    menu,
    loading = false,
    converters = []
}) {
    const columns = useMemo(() => createColumns(), []);

    return <DataList
        title={title}
        menu={menu}
        loading={loading}
        columns={columns}
        rows={converters}
        newUrl="converters/new"
        newEntity="Converter" />;
};