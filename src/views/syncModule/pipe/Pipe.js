import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import {
    Container,
    Stack,
    Button
} from '@mui/material';

import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import GridItem from '../../common/GridItem.js';
import FormControInput from '../../common/FormControlInput';
import SingleSelect from '../../common/SingleSelect';

import pipeUtils from './utils/pipe';

export default function Pipe({
    breadcrumbs = [],
    loading = false,
    pipe = {},
    systems = [],
    directions = [],
    topologies = [],
    onSave,
    onClose
}) {
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedPipe, setUnsavedPipe] = useState(
        () => pipeUtils.normalizeProperties(pipeUtils.createUnsaved(pipe), systems, directions, topologies));
    const [validationState, setValidationState] = useState({});
    const [saving, setSaving] = useState(false);

    const localDirections = useMemo(() => directions.map(direction => ({
        id: direction.value,
        name: direction.label
    })), [directions]);

    useEffect(() => {
        setUnsavedPipe(pipeUtils.normalizeProperties(pipeUtils.createUnsaved(pipe), systems, directions, topologies));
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
            
            return pipeUtils.normalizeProperties(newPipe, systems, directions, topologies);
        });
    }, [setUnsavedPipe, systems, directions, topologies]);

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

    return <Container>
        <Stack spacing={2}>
            <GridItem>
                <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
            </GridItem>
            <GridItem>
                <Stack spacing={2}>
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
                    <Stack spacing={2}>
                        {onSave || onClose ? <Stack direction="row" spacing={2}>
                            {onSave && <Button variant="contained" disabled={localLoading || saving} onClick={save}>Save</Button>}
                            {onClose && <Button variant="outlined" disabled={saving} onClick={() => onClose()}>Close</Button>}
                        </Stack> : <></>}
                    </Stack>
                </Stack>
            </GridItem>
        </Stack>
    </Container>;
}