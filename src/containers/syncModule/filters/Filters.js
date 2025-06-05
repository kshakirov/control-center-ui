import {
    useState,
    useEffect
} from 'react';

import axios from 'axios';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import FiltersView from '../../../views/syncModule/filters/Filters';

import useDocumentTitle from '../../hooks/useDocumentTitle';

export default function Filters() {
    const [filtersLoading, setFiltersLoading] = useState(true);
    const [filters, setFilters] = useState([]);

    useEffect(() => {
        setFiltersLoading(true);
        axios.get('/sync-module/filters')
            .then(res => setFilters(res.data))
            .catch(e => console.log(e))
            .finally(() => setFiltersLoading(false));
    }, []);

    useDocumentTitle('Filters');

    return <FiltersView
        menu={MENU}
        loading={filtersLoading}
        filters={filters} />;
}