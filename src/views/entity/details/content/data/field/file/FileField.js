import {
    useState,
    useCallback
} from 'react';

import JsFileDownloader from 'js-file-downloader';

import {
    Stack,
    ButtonGroup,
    Button
} from '@mui/material';

import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import SettingsIcon from '@mui/icons-material/Settings';

import FileUploadButton from '../../../../../../common/fileUpload/FileUploadButton';
import WebcamCaptureButton from '../../../../../../common/webcamCapture/WebcamCaptureButton';
import FilePreview from '../../../../../../common/filePreview/FilePreview';

import AuditButton from '../common/audit/AuditButton';

import AdvancedDownloadDialog from './AdvancedDownloadDialog';

import useValue from '../hooks/useValue';

export default function FileField({
    loading = false,
    disabled = false,
    item = {},
    onLoadAudits,
    onDownloadFile,
    onChange
}) {
    const [value, changeValue] = useValue(item, onChange);
    const [downloading, setDownloading] = useState(false);
    const [showAdvancedDownloadDialog, setShowAdvancedDownloadDialog] = useState(false);

    const uploadFile = useCallback(file => {
        const reader = Object.assign(new FileReader(), {
            onload: () => changeValue(oldValue => ({
                ...oldValue,
                base64: reader.result
            })),
            onerror: () => console.log(reader.error),
        });

        reader.readAsDataURL(file);
    }, [changeValue]);

    const uploadCapture = useCallback(base64 => changeValue(oldValue => ({
        ...oldValue,
        base64
    })), [changeValue]);

    const download = useCallback((
        params = {}
    ) => {
        if (!onDownloadFile || !value.downloadUrl) {
            return;
        }
        
        const {
            fileName,
            width,
            height
        } = params;

        const additionalParamsAsString = width > 0 && height > 0 ? `?width=${width}&height=${height}` : '';
        const downloadUrl = value.downloadUrl + additionalParamsAsString;

        setDownloading(true);
        onDownloadFile(downloadUrl)
            .then(result => result.data && result.fileName ? new JsFileDownloader({
                url: window.URL.createObjectURL(result.data),
                filename: fileName || result.fileName || 'download'
            }) : new JsFileDownloader({
                url: window.URL.createObjectURL(result),
                filename: fileName || 'download'
            }))
            .catch(() => {}) // Ignore errors
            .finally(() => setDownloading(false));

        setShowAdvancedDownloadDialog(false);
    }, [onDownloadFile, value.downloadUrl]);

    return <>
        <Stack spacing={1}>
            <FilePreview
                fileInfo={value}
                size={item.previewSize} />
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <FileUploadButton
                    size="small"
                    variant="outlined"
                    color="success"
                    disabled={item.readOnly || loading || disabled || downloading}
                    onSelect={uploadFile} />
                <WebcamCaptureButton
                    size="small"
                    variant="outlined"
                    color="warning"
                    disabled={item.readOnly || loading || disabled || downloading}
                    onCapture={uploadCapture} />
                {(onDownloadFile && value.downloadUrl && !value.base64) && <ButtonGroup
                    size="small"
                    variant="outlined"
                    disabled={disabled || downloading}
                >
                    <Button
                        startIcon={<CloudDownloadIcon fontSize="inherit" />}
                        onClick={() => download()}
                    >Download file</Button>
                    <Button onClick={() => setShowAdvancedDownloadDialog(true)}>
                        <SettingsIcon fontSize="small" />
                    </Button>
                </ButtonGroup>}
                {onLoadAudits && <AuditButton
                    disabled={loading || disabled}
                    item={item}
                    onLoadAudits={onLoadAudits} />}
            </Stack>
        </Stack>
        {showAdvancedDownloadDialog && <AdvancedDownloadDialog
            fileName={value.fileName}
            defaultCustomSize={item.previewSize}
            onDownload={download}
            onClose={() => setShowAdvancedDownloadDialog(false)} />}
    </>;
}