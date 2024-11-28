import {
    useState,
    useEffect
} from 'react';

import {
    Container,
    Stack
} from '@mui/material';

import axios from 'axios';

import MENUS from '../../../navigation/menus';

import AppBar from '../../../PimsAppBar.js';
import TransformationSchemasView from '../../../views/syncModule/transformationSchemas/TransformationSchemas';

const BREADCRUMBS = [{
    key: 'transformationSchemas',
    title: 'Transformation schemas'
}];

export default function TransformationSchemas() {
    const [transformationSchemasLoading, setTransformationSchemasLoading] = useState(true);
    const [transformationSchemas, setTransformationSchemas] = useState([]);
    const [entityTypes, setEntityTypes] = useState([]);
    const [directions, setDirections] = useState([]);

    useEffect(() => {
        setTransformationSchemasLoading(true);
        axios.get('/sync-module/transformation-schemas')
            .then(res => {
                setTransformationSchemas(res.data?.schemas || []);
                setEntityTypes(res.data?.entityTypes || []);
                setDirections(res.data?.directions || []);
            })
            .catch(e => console.log(e))
            .finally(() => setTransformationSchemasLoading(false));
    }, []);

    return <Stack spacing={1}>
        <AppBar menu={MENUS.SYNC} />
        <Container maxWidth={false}>
            <TransformationSchemasView
                breadcrumbs={BREADCRUMBS}
                loading={transformationSchemasLoading}
                transformationSchemas={transformationSchemas}
                entityTypes={entityTypes}
                directions={directions} />
        </Container>
    </Stack>;
}