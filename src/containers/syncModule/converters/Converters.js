import {
    useState,
    useEffect
} from 'react';

import axios from 'axios';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import ConvertersView from '../../../views/syncModule/converters/Converters.js';

import useDocumentTitle from '../../hooks/useDocumentTitle';

export default function Converters() {
    const [convertersLoading, setConvertersLoading] = useState(true);
    const [converters, setConverters] = useState([]);

    useEffect(() => {
        setConvertersLoading(true);
        axios.get('/sync-module/converters')
            .then(res => setConverters(res.data))
            .catch(e => console.log(e))
            .finally(() => setConvertersLoading(false));
    }, []);

    useDocumentTitle('Converters');

    return <ConvertersView
        menu={MENU}
        loading={convertersLoading}
        converters={converters} />;
}