import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    Box,
    Stack,
    Grid
} from '@mui/material';

import GridItem from "../../common/GridItem";
import SingleElementContainer from "../../container/SingleElement";

import Settings from "./settings/Settings";

import Attributes, {
    UNLIMITED_MAX_DEPTH as ATTRIBUTES_UNLIMITED_MAX_DEPTH
} from "./attributes/Attributes";

import Tabs from "./tabs/Tabs";
import Filters from "./filters/Filters";
import GraphConfigurations from "./graphs/GraphConfigurations";

import attributeChainUtils from '../../common/utils/attributeChain';

import roleUtils from './utils/role';
import attributeSetUtils from './utils/attributeSet';

const DEFAULT_OBJECT = {};
const DEFAULT_ARRAY = [];

export default function AttributeSet({
    parent,
    title = 'Attribute set',
    menu,
    loading = false,
    autofillSlug = false,
    attributeSet = DEFAULT_OBJECT,
    entityType = undefined,
    attributes = DEFAULT_ARRAY,
    tabs = DEFAULT_ARRAY,
    filters = DEFAULT_ARRAY,
    users = DEFAULT_ARRAY,
    userRoles = DEFAULT_ARRAY,
    attributeChainAttributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    onSave,
    onClose
}) {
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedAttributeSet, setUnsavedAttributeSet] = useState(() => attributeSetUtils.normalizeProperties(
        attributeSetUtils.createUnsavedAttributeSet(attributeSet, autofillSlug), entityType));
    const [validationState, setValidationState] = useState({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setUnsavedAttributeSet(unsavedAttributeSet => attributeSetUtils.normalizeProperties(
            attributeSetUtils.createUnsavedAttributeSet(attributeSet, unsavedAttributeSet.autofillSlug), entityType));
    }, [attributeSet, entityType]);

    useEffect(() => {
        setLocalLoading(loading);
    }, [loading]);

    const changeUnsavedAttributeSet = useCallback(changedProperties => {
        setUnsavedAttributeSet(unsavedAttributeSet => {
            const newAttributeSet = {
                ...unsavedAttributeSet,
                ...(changedProperties instanceof Function ? changedProperties(unsavedAttributeSet) : changedProperties)
            };
            
            return attributeSetUtils.normalizeProperties(newAttributeSet, entityType, {
                nameChanged: unsavedAttributeSet.name !== newAttributeSet.name,
                roleChanged: unsavedAttributeSet.role !== newAttributeSet.role
            });
        });
    }, [setUnsavedAttributeSet, entityType]);

    const save = useCallback(() => {
        if (!onSave) {
            return;
        }

        const validationResult = attributeSetUtils.validate(unsavedAttributeSet);
        setValidationState(validationResult);

        if (Object.keys(validationResult).length > 0) {
            return;
        }

        setSaving(true);

        const saveResult = onSave(attributeSetUtils.createAttributeSet(unsavedAttributeSet), unsavedAttributeSet);
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setSaving(false));
        } else {
            setSaving(false);
        }
    }, [unsavedAttributeSet, onSave]);

    return <SingleElementContainer
        parent={parent}
        title={title}
        menu={menu}
        paper
        loading={localLoading}
        disabled={saving}
        onSave={save}
        onClose={onClose}
    >
        <Box>
            <Grid container spacing={1}>
                <Grid item xs={12} md={6}>
                    <GridItem>
                        <Settings
                            loading={localLoading}
                            disabled={saving}
                            attributeSet={unsavedAttributeSet}
                            entityType={entityType}
                            users={users}
                            userRoles={userRoles}
                            validationState={validationState}
                            onChange={changeUnsavedAttributeSet} />
                    </GridItem>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Stack spacing={1}>
                        {unsavedAttributeSet.role !== roleUtils.ROLES.ENTITY_DETAILS_TABS_COLLECTION.id && <GridItem>
                            <Attributes
                                loading={localLoading}
                                disabled={saving}
                                maxDepth={unsavedAttributeSet.role === roleUtils.ROLES.ATTRIBUTES_REQUIRED_BY_GRAPH.id ? 1 : ATTRIBUTES_UNLIMITED_MAX_DEPTH}
                                attributeSet={unsavedAttributeSet}
                                availableAttributes={attributes}
                                attributeChainAttributesResolver={attributeChainAttributesResolver}
                                onChange={changeUnsavedAttributeSet} />
                        </GridItem>}
                        {unsavedAttributeSet.role === roleUtils.ROLES.ENTITY_DETAILS_TABS_COLLECTION.id && <>
                            <GridItem>
                                <Tabs
                                    loading={localLoading}
                                    disabled={saving}
                                    attributeSet={unsavedAttributeSet}
                                    tabs={tabs}
                                    onChange={changeUnsavedAttributeSet} />
                            </GridItem>
                            <GridItem>
                                <Filters
                                    loading={localLoading}
                                    disabled={saving}
                                    attributeSet={unsavedAttributeSet}
                                    filters={filters}
                                    onChange={changeUnsavedAttributeSet} />
                            </GridItem>
                        </>}
                        {unsavedAttributeSet.role === roleUtils.ROLES.ATTRIBUTES_REQUIRED_BY_GRAPH.id && <GridItem>
                            <GraphConfigurations
                                loading={localLoading}
                                disabled={saving}
                                attributeSet={unsavedAttributeSet}
                                attributes={attributes}
                                onChange={changeUnsavedAttributeSet} />
                        </GridItem>}
                    </Stack>
                </Grid>
            </Grid>
        </Box>
    </SingleElementContainer>;
}