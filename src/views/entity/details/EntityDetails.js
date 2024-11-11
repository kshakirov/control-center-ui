import {
    useState,
    useMemo,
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
import Actions from './navigation/Actions';
import Content from './content/Content';

export default function EntityDetails({
    breadcrumbs = [],
    loading = false,
    entity = {},
    attributeSets = [],
    currentAttributeSetId,
    onCurrentAttributeSetIdChange,
    onLoadEntities,
    onLoadAudits,
    onDownloadFile,
    onSave,
    onClose
}) {
    const [changedProperties, setChangedProperties] = useState({});
    const [processing, setProcessing] = useState(false);

    const canSave = useMemo(() => Object.keys(changedProperties).length > 0, [changedProperties]);

    useEffect(() => {
        setChangedProperties({});
    }, [entity]);

    // TODO Remove
    useEffect(() => {
        console.log(changedProperties, 'changedProperties');
    }, [changedProperties]);

    const changeItemValue = useCallback((item, value) => setChangedProperties(changedProperties => ({
        ...changedProperties,
        [item.path]: {
            type: item.type,
            value
        }
    })), []);

    const save = useCallback(() => {
        if (!onSave) {
            return;
        }

        setProcessing(true);

        const saveResult = onSave(changedProperties);
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setProcessing(false));
        } else {
            setProcessing(false);
        }
    }, [onSave, changedProperties]);

    return <Container>
        <Stack spacing={1}>
            <GridItem>
                <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
            </GridItem>
            <GridItem>
                <Stack spacing={1}>
                    <Navigation
                        loading={loading}
                        disabled={processing}
                        currentAttributeSetId={currentAttributeSetId}
                        attributeSets={attributeSets}
                        onCurrentAttributeSetIdChange={onCurrentAttributeSetIdChange} />
                    <Content
                        loading={loading}
                        disabled={processing}
                        entity={entity}
                        changedProperties={changedProperties}
                        onLoadEntities={onLoadEntities}
                        onLoadAudits={onLoadAudits}
                        onDownloadFile={onDownloadFile}
                        onChange={changeItemValue} />
                </Stack>
                <Actions
                    loading={loading}
                    disabled={processing}
                    canSave={canSave}
                    onSave={save}
                    onClose={onClose} />
            </GridItem>
        </Stack>
    </Container>;
}
