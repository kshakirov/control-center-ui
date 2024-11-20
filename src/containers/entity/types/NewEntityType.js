import {
    useState,
    useCallback
} from 'react';

import {
    useNavigate
} from 'react-router-dom';

import {
    Alert,
    Snackbar
} from '@mui/material';

import axios from 'axios';

import MENUS from '../../../navigation/menus';

import AppBar from '../../../PimsAppBar.js';
import EntityTypeView from '../../../views/entity/type/EntityType';

const BREADCRUMBS = [{
    key: 'entityTypes',
    title: 'Entity types',
    url: 'entity-types'
}, {
    key: 'entityTypeNew',
    title: 'New'
}];

export default function NewEntityType() {
    const navigate = useNavigate();

    const [error, setError] = useState(undefined);
    const [initialEntityType] = useState({});

    const save = useCallback(data => {
        return axios.post('/entity-types', data)
            .then(({
                data
            }) => navigate({
                pathname: `/entity-types/${data?.id || ''}`
            }))
            .catch(e => setError(e.response?.data?.error || e.message));
    }, [navigate]);

    const close = useCallback(() => navigate({
        pathname: '/entity-types'
    }), [navigate]);

    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <AppBar menus={MENUS.ENTITY.children} />
        <EntityTypeView
            breadcrumbs={BREADCRUMBS}
            entityType={initialEntityType}
            onSave={save}
            onClose={close} />
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
};
