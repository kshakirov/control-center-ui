import {
    useState,
    useCallback
} from 'react';

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Stack,
    Switch,
    FormGroup,
    FormControlLabel
} from '@mui/material';

import FormControlInput from '../../../../../../common/FormControlInput';

export default function AdvancedDownloadDialog({
    fileName = '',
    defaultCustomSize = 100,
    onDownload = () => {},
    onClose = () => {}
}) {
    const [localFileName, setLocalFileName] = useState(fileName);
    const [customResolution, setCustomResolution] = useState(false);
    const [customWidth, setCustomWidth] = useState(defaultCustomSize);
    const [customHeight, setCustomHeight] = useState(defaultCustomSize);

    const changeCustomResolution = useCallback(() => setCustomResolution(customResolution => !customResolution), []);
    
    const download = useCallback(() => {
        if (!onDownload) {
            return;
        }

        const params = {
            fileName: localFileName
        };

        if (customResolution) {
            params.width = customWidth > 0 ? customWidth : defaultCustomSize;
            params.height = customHeight > 0 ? customHeight : defaultCustomSize;
        }

        onDownload(params);
    }, [defaultCustomSize, onDownload, localFileName, customResolution, customWidth, customHeight]);
    
    return <Dialog open fullWidth onClose={onClose}>
        <DialogTitle>Advanced download</DialogTitle>
        <DialogContent dividers>
            <Stack spacing={1}>
                <FormControlInput
                    size="small"
                    label="File name"
                    value={localFileName}
                    onChange={setLocalFileName} />
                <FormGroup>
                    <FormControlLabel
                        control={<Switch size="small" />} 
                        label={customResolution ? 'Custom resolution' : 'Native / default resolution'}
                        checked={customResolution}
                        onChange={changeCustomResolution} />
                </FormGroup>
                {customResolution && <>
                    <FormControlInput
                        type="number"
                        size="small"
                        label="Width"
                        value={customWidth}
                        onChange={setCustomWidth} />
                    <FormControlInput
                        type="number"
                        size="small"
                        label="Height"
                        value={customHeight}
                        onChange={setCustomHeight} />
                </>}
            </Stack>
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="contained"
                color="primary"
                onClick={download}>Download</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={onClose}>Cancel</Button>
        </DialogActions>
    </Dialog>;
};