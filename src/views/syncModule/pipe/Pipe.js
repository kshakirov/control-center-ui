import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import {
    Stack,
    IconButton
} from '@mui/material';

import RefreshIcon from '@mui/icons-material/Refresh';

import SingleElementContainer from "../../container/SingleElement";
import FormControInput from '../../common/FormControlInput';
import SingleSelect from '../../common/SingleSelect';

import slugifyUtils from '../../common/utils/slugify';

import pipeUtils from './utils/pipe';

export default function Pipe({
    parent,
    title = 'Pipe',
    menu,
    loading = false,
    autofillSlug = false,
    pipe = {},
    systems = [],
    directions = [],
    topologies = [],
    onSave,
    onClose
}) {
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedPipe, setUnsavedPipe] = useState(
        () => pipeUtils.normalizeProperties(pipeUtils.createUnsaved(pipe, autofillSlug), systems, directions, topologies));
    const [validationState, setValidationState] = useState({});
    const [saving, setSaving] = useState(false);

    const localDirections = useMemo(() => directions.map(direction => ({
        id: direction.value,
        name: direction.label
    })), [directions]);

    useEffect(() => {
        setUnsavedPipe(unsavedPipe => pipeUtils.normalizeProperties(
            pipeUtils.createUnsaved(pipe, unsavedPipe.autofillSlug), systems, directions, topologies));
    }, [pipe, systems, directions, topologies]);

    useEffect(() => {
        setLocalLoading(loading);
    }, [loading]);

    const changeUnsavedPipe = useCallback(changedProperties => {
        setUnsavedPipe(unsavedPipe => {
            const newPipe = {
                ...unsavedPipe,
                ...(changedProperties instanceof Function ? changedProperties(unsavedPipe) : changedProperties)
            };
            
            return pipeUtils.normalizeProperties(newPipe, systems, directions, topologies, {
                nameChanged: unsavedPipe.name !== newPipe.name
            });
        });
    }, [setUnsavedPipe, systems, directions, topologies]);

    const slugify = useCallback(() => changeUnsavedPipe({
        slug: slugifyUtils.slugify(unsavedPipe.name)
    }), [changeUnsavedPipe, unsavedPipe.name]);

    const save = useCallback(() => {
        if (!onSave) {
            return;
        }

        const validationResult = pipeUtils.validate(unsavedPipe);
        setValidationState(validationResult);

        if (Object.keys(validationResult).length > 0) {
            return;
        }

        setSaving(true);

        const saveResult = onSave(pipeUtils.create(unsavedPipe));
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setSaving(false));
        } else {
            setSaving(false);
        }
    }, [unsavedPipe, onSave]);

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
        <Stack spacing={1}>
            <FormControInput
                id="pipe-name"
                label="Name"
                loading={localLoading}
                disabled={saving}
                error={!!validationState.name}
                helper={validationState.name}
                value={unsavedPipe.name}
                onChange={name => changeUnsavedPipe({
                    name: name
                })} />
            <FormControInput
                id="pipe-slug"
                label="Slug"
                loading={localLoading}
                disabled={saving}
                error={!!validationState.slug}
                helper={validationState.slug}
                adornment={{
                    end: <IconButton
                        size="small"
                        title="Regenerate"
                        disabled={localLoading || saving}
                        onClick={slugify}
                    >
                        <RefreshIcon fontSize="small" />
                    </IconButton>
                }}
                value={unsavedPipe.slug}
                onChange={slug => changeUnsavedPipe({
                    autofillSlug: false,
                    slug: slug
                })} />
            <SingleSelect
                id="pipe-source-system"
                label="Source system"
                loading={localLoading}
                disabled={saving}
                error={!!validationState.sourceSystemId}
                helper={validationState.sourceSystemId}
                menuItems={systems}
                value={unsavedPipe.sourceSystemId}
                onChange={sourceSystemId => changeUnsavedPipe({
                    sourceSystemId: sourceSystemId
                })} />
            <SingleSelect
                id="pipe-target-system"
                label="Target system"
                loading={localLoading}
                disabled={saving}
                error={!!validationState.targetSystemId}
                helper={validationState.targetSystemId}
                menuItems={systems}
                value={unsavedPipe.targetSystemId}
                onChange={targetSystemId => changeUnsavedPipe({
                    targetSystemId: targetSystemId
                })} />
            <SingleSelect
                id="pipe-direction"
                label="Direction"
                loading={localLoading}
                disabled={saving}
                error={!!validationState.direction}
                helper={validationState.direction}
                menuItems={localDirections}
                value={unsavedPipe.direction}
                onChange={direction => changeUnsavedPipe({
                    direction: direction
                })} />
            <SingleSelect
                id="pipe-topology"
                label="Topology"
                loading={localLoading}
                disabled={saving}
                error={!!validationState.topologyId}
                helper={validationState.topologyId}
                menuItems={topologies}
                value={unsavedPipe.topologyId}
                onChange={topologyId => changeUnsavedPipe({
                    topologyId: topologyId
                })} />
        </Stack>
    </SingleElementContainer>;
}