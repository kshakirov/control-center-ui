import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    Container,
    Stack,
    Button,
    Tabs,
    Tab
} from '@mui/material';

import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import GridItem from '../../common/GridItem.js';

import Main from "./main/Main";
import CodeEditor from "./code/CodeEditor";

import converterUtils from './utils/converter';

export default function Converter({
    breadcrumbs = [],
    loading = false,
    converter = {},
    onSave,
    onClose
}) {
    const [tabIndex, setTabIndex] = useState(0);
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedConverter, setUnsavedConverter] = useState(
        () => converterUtils.normalizeProperties(converterUtils.createUnsavedConverter(converter)));
    const [validationState, setValidationState] = useState({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setUnsavedConverter(
            converterUtils.normalizeProperties(converterUtils.createUnsavedConverter(converter)));
    }, [converter]);

    useEffect(() => {
        setLocalLoading(loading);
    }, [loading]);

    const changeUnsavedConverter = useCallback(changedProperties => {
        setUnsavedConverter(unsavedConverter => {
            const newConverter = {
                ...unsavedConverter,
                ...(changedProperties instanceof Function ? changedProperties(unsavedConverter) : changedProperties)
            };
            
            return converterUtils.normalizeProperties(newConverter);
        });
    }, [setUnsavedConverter]);

    const save = useCallback(() => {
        if (!onSave) {
            return;
        }

        const validationResult = converterUtils.validate(unsavedConverter);
        setValidationState(validationResult);

        if (Object.keys(validationResult).length > 0) {
            return;
        }

        setSaving(true);

        const saveResult = onSave(converterUtils.createConverter(unsavedConverter));
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setSaving(false));
        } else {
            setSaving(false);
        }
    }, [unsavedConverter, onSave]);

    return <Container>
        <Stack spacing={2}>
            <GridItem>
                <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
            </GridItem>
            <GridItem>
                <Stack spacing={2}>
                    <Tabs value={tabIndex} onChange={(_event, newTabIndex) => setTabIndex(newTabIndex)}>
                        <Tab label="Main" />
                        <Tab label="Code editor" />
                    </Tabs>
                    {tabIndex === 0 && <Main
                        loading={localLoading}
                        disabled={saving}
                        converter={unsavedConverter}
                        validationState={validationState}
                        onChange={changeUnsavedConverter} />}
                    {tabIndex === 1 && <CodeEditor
                        loading={localLoading}
                        disabled={saving}
                        converter={unsavedConverter}
                        validationState={validationState}
                        onChange={changeUnsavedConverter} />}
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