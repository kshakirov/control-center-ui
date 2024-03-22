import {
    Container,
    Stack
} from '@mui/material';

import PimsBreadcrumbs from "../../../common/Breadcrumbs.js";
import GridItem from '../../../common/GridItem.js';

import Navigation from './navigation/Navigation';
import Content from './content/Content';

export default function Product({
    breadcrumbs = [],
    loading = false,
    entity = {},
    attributeSets = [],
    currentAttributeSetId,
    onCurrentAttributeSetIdChange = () => {}
}) {
    const disabled = false;

    return <Container>
        <Stack spacing={2}>
            <GridItem>
                <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
            </GridItem>
            <GridItem>
                <Stack spacing={2}>
                    <Navigation
                        loading={loading}
                        disabled={disabled}
                        currentAttributeSetId={currentAttributeSetId}
                        attributeSets={attributeSets}
                        onCurrentAttributeSetIdChange={onCurrentAttributeSetIdChange} />
                    <Content
                        loading={loading}
                        disabled={disabled}
                        entity={entity} />
                </Stack>
            </GridItem>
        </Stack>
    </Container>;
}
