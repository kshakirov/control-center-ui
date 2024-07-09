import {
    useState,
    useEffect
} from 'react';

import {
    Container
} from '@mui/material';

import axios from 'axios';

import MENUS from '../menus';

import AppBar from '../../../PimsAppBar.js';
import TransformationSchemesView from '../../../views/syncModule/transformationSchemes/TransformationSchemes';

const BREADCRUMBS = [{
    key: 'transformationSchemes',
    title: 'Transformation schemes'
}];

export default function TransformationSchemes() {
    const [transformationSchemesLoading, setTransformationSchemesLoading] = useState(true);
    const [transformationSchemes, setTransformationSchemes] = useState([]);
    const [entityTypes, setEntityTypes] = useState([]);
    const [directions, setDirections] = useState([]);

    useEffect(() => {
        setTransformationSchemesLoading(true);
        axios.get('/sync-module/transformation-schemas')
            .then(res => {
                setTransformationSchemes(res.data?.schemas || []);
                setEntityTypes(res.data?.entityTypes || []);
                setDirections(res.data?.directions || []);
            })
            .catch(e => console.log(e))
            .finally(() => setTransformationSchemesLoading(false));
    }, []);

    return <>
        <AppBar menus={MENUS} />
        <Container>
            <TransformationSchemesView
                breadcrumbs={BREADCRUMBS}
                loading={transformationSchemesLoading}
                transformationSchemes={transformationSchemes}
                entityTypes={entityTypes}
                directions={directions} />
        </Container>
    </>;
}