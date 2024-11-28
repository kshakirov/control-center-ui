import {
    useState,
    useEffect
} from 'react';

import {
    Container
} from '@mui/material';

import axios from 'axios';

import MENUS from '../../../navigation/menus';

import AppBar from '../../../PimsAppBar.js';
import EntityTypesView from '../../../views/entity/types/EntityTypes';

const BREADCRUMBS = [{
    key: 'entityTypes',
    title: 'Entity types'
}];

export default function EntityTypes() {
    const [entityTypesLoading, setEntityTypesLoading] = useState(true);
    const [entityTypes, setEntityTypes] = useState([]);

    useEffect(() => {
        setEntityTypesLoading(true);
        axios.get('/entity-types')
            .then(res => setEntityTypes(res.data || []))
            .catch(e => console.log(e))
            .finally(() => setEntityTypesLoading(false));
    }, []);

    return <>
        <AppBar menu={MENUS.ENTITY} />
        <Container maxWidth={false}>
            <EntityTypesView
                breadcrumbs={BREADCRUMBS}
                loading={entityTypesLoading}
                entityTypes={entityTypes} />
        </Container>
    </>;
}