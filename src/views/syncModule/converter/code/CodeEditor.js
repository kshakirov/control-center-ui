import CodeEditorComponent from '../../../common/CodeEditor';

export default function CodeEditor({
    loading = false,
    disabled = false,
    converter = {},
    validationState = {},
    onChange = () => {}
}) {
    return <CodeEditorComponent
        name="converter-code-editor-code-editor"
        readOnly={loading || disabled}
        mode={converter.language}
        minLines={20}
        error={!!validationState.code}
        helper={validationState.code}
        value={converter.code || ''}
        onChange={code => onChange({
            code: code
        })} />;
};