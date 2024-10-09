import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    Container,
    Stack
} from '@mui/material';

import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import GridItem from '../../common/GridItem.js';

import Navigation from './navigation/Navigation';
import Content from './content/Content';

export default function EntityDetails({
    breadcrumbs = [],
    loading = false,
    entity = {},
    attributeSets = [],
    currentAttributeSetId,
    onCurrentAttributeSetIdChange,
    onLoadEntities
}) {
    const [changedProperties, setChangedProperties] = useState({});
    const [disabled/*, setDisabled*/] = useState(false); // TODO

    // TODO Remove or replace for similar (same root) attributes
    const changeItemValue = useCallback((path, value) => setChangedProperties(changedProperties => ({
        ...changedProperties,
        [path]: value
    })), []);

    // TODO show dialog
    useEffect(() => {
        setChangedProperties({});
    }, [currentAttributeSetId]);

    // TODO Remove
    useEffect(() => {
        console.log(changedProperties, 'changedProperties');
    }, [changedProperties]);

    return <Container>
        <Stack spacing={1}>
            <GridItem>
                <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
            </GridItem>
            <GridItem>
                <Stack spacing={1}>
                    <Navigation
                        loading={loading}
                        disabled={disabled}
                        currentAttributeSetId={currentAttributeSetId}
                        attributeSets={attributeSets}
                        onCurrentAttributeSetIdChange={onCurrentAttributeSetIdChange} />
                    <Content
                        loading={loading}
                        disabled={disabled}
                        entity={entity}
                        changedProperties={changedProperties}
                        onLoadEntities={onLoadEntities}
                        onChange={changeItemValue} />
                </Stack>
            </GridItem>
        </Stack>
    </Container>;
}
