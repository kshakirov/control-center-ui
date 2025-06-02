import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    Stack,
    Tabs,
    Tab
} from '@mui/material';

import SingleElementContainer from "../../container/SingleElement";

import Main from "./main/Main";
import CodeEditor from "./code/CodeEditor";

import converterUtils from './utils/converter';

export default function Converter({
    parent,
    title = 'Converter',
    menu,
    loading = false,
    autofillSlug = false,
    converter = {},
    onSave,
    onClose,
    onUploadFile,
    onValidateFile,
    onRefreshFiles,
    onDownloadFile,
    onDeleteFile
}) {
    const [tabIndex, setTabIndex] = useState(0);
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedConverter, setUnsavedConverter] = useState(
        () => converterUtils.normalizeProperties(converterUtils.createUnsavedConverter(converter, autofillSlug)));
    const [validationState, setValidationState] = useState({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setUnsavedConverter(unsavedConverter => converterUtils.normalizeProperties(
            converterUtils.createUnsavedConverter(converter, unsavedConverter.autofillSlug)));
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
            
            return converterUtils.normalizeProperties(newConverter, {
                nameChanged: unsavedConverter.name !== newConverter.name
            });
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

        const saveResult = onSave(converterUtils.createConverter(unsavedConverter), unsavedConverter);
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setSaving(false));
        } else {
            setSaving(false);
        }
    }, [unsavedConverter, onSave]);

    return <SingleElementContainer
        maxWidth="xl"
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
            <Tabs value={tabIndex} onChange={(_event, newTabIndex) => setTabIndex(newTabIndex)}>
                <Tab label="Main" />
                <Tab label="Code editor" />
            </Tabs>
            {tabIndex === 0 && <Main
                loading={localLoading}
                disabled={saving}
                converter={unsavedConverter}
                validationState={validationState}
                onChange={changeUnsavedConverter}
                onUploadFile={onUploadFile}
                onValidateFile={onValidateFile}
                onRefreshFiles={onRefreshFiles}
                onDownloadFile={onDownloadFile}
                onDeleteFile={onDeleteFile} />}
            {tabIndex === 1 && <CodeEditor
                loading={localLoading}
                disabled={saving}
                converter={unsavedConverter}
                validationState={validationState}
                onChange={changeUnsavedConverter} />}
        </Stack>
    </SingleElementContainer>;
}