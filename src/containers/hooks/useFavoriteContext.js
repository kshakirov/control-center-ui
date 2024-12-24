import {
    useState,
    useEffect,
    useCallback
} from 'react';

import axios from 'axios';

const DEFAULT_DATA = {
    viewId: undefined,
    name: undefined,
    routeId: undefined,
    routeParameters: {},
    routeSearchParameters: {}
};

const validateData = (
    data = DEFAULT_DATA
) => {
    if (!data.viewId) {
        throw new Error('data.viewId is required');
    }

    if (!data.name) {
        throw new Error('data.name is required');
    }

    if (!data.routeId) {
        throw new Error('data.routeId is required');
    }
};

const useFavoriteContext = (
    data = DEFAULT_DATA
) => {
    validateData(data);

    const [loading, setLoading] = useState(false);
    const [value, setValue] = useState(false);

    useEffect(() => {
        setLoading(true);

        axios.post('/user-favorites/exists', {
            viewId: data.viewId
        })
            .then(({
                data
            }) => setValue(data.result))
            .catch(e => console.log(e))
            .finally(() => setLoading(false));
    }, [data.viewId]);

    const add = useCallback(() => axios.post('/user-favorites', {
        viewId: data.viewId,
        name: data.name,
        routeId: data.routeId,
        routeParameters: data.routeParameters || DEFAULT_DATA.routeParameters,
        routeSearchParameters: data.routeSearchParameters || DEFAULT_DATA.routeSearchParameters
    }).then(({
        data
    }) => {
        setValue(data.result);
        return data;
    }).catch(error => console.log('Add favorite error:', error)), [data.viewId, data.name, data.routeId, data.routeParameters, data.routeSearchParameters]);

    const remove = useCallback(() => axios.delete('/user-favorites', {
        data: {
            viewId: data.viewId
        }
    }).then(({
        data
    }) => {
        setValue(!data.result);
        return data;
    }).catch(error => console.log('Remove favorite error:', error)), [data.viewId]);

    return {
        loading,
        disabled: false,
        value,
        add,
        remove
    };
};

export default useFavoriteContext;