import {
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import DataList from '../../container/DataList';

import languageUtils from '../converter/utils/language';
import typeUtils from '../converter/utils/type';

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
            field: 'language',
            headerName: 'Language',
            width: 250,
            valueFormatter: ({ value }) => languageUtils.findById(value)?.name || value
        },
        {
            field: 'type',
            headerName: 'Type',
            width: 250,
            valueFormatter: ({ value }) => typeUtils.findById(value)?.name || value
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