import {
    useState,
    useMemo,
    useCallback
} from 'react';

import {
    styled
} from '@mui/material/styles';

import JsFileDownloader from 'js-file-downloader';

import {
    Stack,
    ButtonGroup,
    Button
} from '@mui/material';

import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import SettingsIcon from '@mui/icons-material/Settings';

import FileUploadButton from '../../../../../common/FileUploadButton';

import AuditButton from '../AuditButton';

import ImageViewerDialog from './ImageViewerDialog';
import AdvancedDownloadDialog from './AdvancedDownloadDialog';

import config from '../../../../../../config/config';

import useValue from '../hooks/useValue';

const Image = styled('img')(({
    previewSize = 100
}) => ({
    cursor: 'pointer',
    width: `${previewSize}px`
}));

export default function FileField({
    loading = false,
    disabled = false,
    item = {},
    onDownloadFile,
    onChange
}) {
    const [value, changeValue] = useValue(item, onChange);
    const [downloading, setDownloading] = useState(false);
    const [showImageViewerDialog, setShowImageViewerDialog] = useState(false);
    const [showAdvancedDownloadDialog, setShowAdvancedDownloadDialog] = useState(false);

    const previewUrl = useMemo(() => value.base64 || config.resolveBackendPath(value.previewUrl), [value.base64, value.previewUrl]);

    const upload = useCallback(file => {
        const reader = Object.assign(new FileReader(), {
            onload: () => changeValue(oldValue => ({
                ...oldValue,
                base64: reader.result
            })),
            onerror: () => console.log(reader.error),
        });

        reader.readAsDataURL(file);
    }, [changeValue]);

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
            {previewUrl && <Image
                src={previewUrl}
                alt={value.fileName || item.name}
                previewSize={item.previewSize}
                onClick={() => setShowImageViewerDialog(true)} />}
            <Stack direction="row" spacing={1}>
                <FileUploadButton
                    size="small"
                    disabled={loading || disabled || downloading}
                    onSelect={upload} />
                {(onDownloadFile && value.downloadUrl && !value.base64) && <ButtonGroup
                    variant="outlined"
                    size="small"
                    disabled={disabled || downloading}
                >
                    <Button
                        startIcon={<CloudDownloadIcon />}
                        onClick={() => download()}
                    >Download file</Button>
                    <Button onClick={() => setShowAdvancedDownloadDialog(true)}>
                        <SettingsIcon fontSize="small" />
                    </Button>
                </ButtonGroup>}
                <AuditButton
                    disabled={loading || disabled} />
            </Stack>
        </Stack>
        {showImageViewerDialog && <ImageViewerDialog
            alt={value.fileName || item.name}
            value={value}
            onClose={() => setShowImageViewerDialog(false)} />}
        {showAdvancedDownloadDialog && <AdvancedDownloadDialog
            fileName={value.fileName}
            defaultCustomSize={item.previewSize}
            onDownload={download}
            onClose={() => setShowAdvancedDownloadDialog(false)} />}
    </>;
}