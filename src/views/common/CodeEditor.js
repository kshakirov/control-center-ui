import {
	FormControl,
	FormHelperText
} from '@mui/material';

import AceEditor from "react-ace";

import "ace-builds/webpack-resolver";

import "ace-builds/src-noconflict/theme-cobalt";

import "ace-builds/src-noconflict/mode-javascript";
import "ace-builds/src-noconflict/mode-json";
import "ace-builds/src-noconflict/mode-python";

import "ace-builds/src-noconflict/ext-language_tools";

import Beautify from 'ace-builds/src-noconflict/ext-beautify';

export default function CodeEditor({
    name = 'code-editor',
    mode = 'javascript',
    minLines = 10,
    maxLines = 30,
    readOnly = false,
    error = false,
    helper = '',
    value = '',
    onChange = () => {}
}) {
    return <FormControl fullWidth>
        <AceEditor
            theme="cobalt"
            enableBasicAutocompletion
            enableLiveAutocompletion
            wrapEnabled
            width="100%"
            fontSize={16}
            commands={Beautify.commands}
            name={name}
            mode={mode}
            minLines={minLines}
            maxLines={maxLines}
            readOnly={readOnly}
            value={value}
            onChange={onChange} />
        {helper && <FormHelperText error={error}>{helper}</FormHelperText>}
    </FormControl>;
};