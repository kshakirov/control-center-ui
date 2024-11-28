import { useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

import {
    Container
} from '@mui/material';

import MENUS from '../../../navigation/menus';

import AppBar from '../../../PimsAppBar.js';
import AttributeSetsView, {
    ALL_ENTITY_TYPE
}  from '../../../views/entity/attributeSets/AttributeSets.js';

const BREADCRUMBS = [{
    key: 'attributeSets',
    title: 'Attribute Sets'
}];

export default function AttributeSets() {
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
        <AppBar menu={MENUS.ENTITY} />
        <Container maxWidth={false}>
            <AttributeSetsView
                breadcrumbs={BREADCRUMBS}
                defaultEntityTypeId={defaultEntityTypeId}
                onEntityTypeIdChange={onEntityTypeIdChange} />
        </Container>
    </>;
}