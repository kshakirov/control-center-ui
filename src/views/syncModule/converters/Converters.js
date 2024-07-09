import {
    useState,
    useEffect,
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import axios from 'axios';

import DataGridWrapper from '../../common/simpleList/DataGridWrapper';

import languageUtils from '../converter/utils/language';
import typeUtils from '../converter/utils/type';

const createColumns = () => {
    return [
        {
            field: 'id',
            headerName: 'ID',
            width: 90,
            renderCell: ({ id, formattedValue }) => <Link to={`/converters/${id}`}>{formattedValue}</Link>
        },
        {
            field: 'name',
            headerName: 'Name',
            minWidth: 250,
            flex: 1,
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
    breadcrumbs = []
}) {
    const [convertersLoading, setConvertersLoading] = useState(true);
    const [converters, setConverters] = useState([]);

    const columns = useMemo(() => createColumns(), []);

    useEffect(() => {
        setConvertersLoading(true);
        axios.get('/sync-module/converters')
            .then(res => setConverters(res.data))
            .catch(e => console.log(e))
            .finally(() => setConvertersLoading(false));
    }, []);

    return <DataGridWrapper
        loading={convertersLoading}
        columns={columns}
        rows={converters}
        breadcrumbs={breadcrumbs}
        newUrl="converters/new"
        newEntity="Converter" />;
};