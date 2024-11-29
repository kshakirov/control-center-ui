import {
    useState,
    useEffect
} from 'react';

import axios from 'axios';

import MENUS from '../../../navigation/menus';

import ConvertersView from '../../../views/syncModule/converters/Converters.js';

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

    return <ConvertersView
        menu={MENUS.SYNC}
        loading={convertersLoading}
        converters={converters} />;
}