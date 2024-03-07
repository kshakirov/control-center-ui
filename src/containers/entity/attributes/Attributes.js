import { useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

import {
    Container
} from '@mui/material';

import AppBar from '../../../PimsAppBar.js';
import AttributesView, {
    ALL_ENTITY_TYPE
}  from '../../../views/entity/attributes/Attributes';

const MENUS = [{
    name: 'Attributes',
    url: 'attributes'
}, {
    name: 'Attribute Sets',
    url: 'attribute-sets'
}];

const BREADCRUMBS = [{
    key: 'attributes',
    title: 'Attributes'
}];

export default function Attributes() {
    const [searchParams, setSearchParams] = useSearchParams();

    const [defaultEntityTypeId] = useState(
        () => searchParams.has('entityTypeId') ? parseInt(searchParams.get('entityTypeId')) : ALL_ENTITY_TYPE.id);

    const onEntityTypeIdChange = useCallback(newEntityTypeId => {
        setSearchParams(localSearchParams => {
            if (newEntityTypeId === ALL_ENTITY_TYPE.id) {
                localSearchParams.delete('entityTypeId');
            } else {
                localSearchParams.set('entityTypeId', newEntityTypeId);
            }
    
            return localSearchParams;
        }, {
            replace: true
        });
    }, [setSearchParams]);

    return <>
        <AppBar menus={MENUS} />
        <Container>
            <AttributesView
                breadcrumbs={BREADCRUMBS}
                defaultEntityTypeId={defaultEntityTypeId}
                onEntityTypeIdChange={onEntityTypeIdChange} />
        </Container>
    </>;
}