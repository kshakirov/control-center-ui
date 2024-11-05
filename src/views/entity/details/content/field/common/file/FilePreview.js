import {
    useState,
    useMemo
} from 'react';

import {
    styled
} from '@mui/material/styles';

import FileViewerDialog from './FileViewerDialog';

import config from '../../../../../../../config/config';

const Image = styled('img')(({
    size = 100
}) => ({
    cursor: 'pointer',
    width: `${size}px`
}));

export default function FilePreview({
    fileInfo = {},
    size = 100
}) {
    const [showFileViewerDialog, setShowFileViewerDialog] = useState(false);

    const previewUrl = useMemo(() => {
        if (fileInfo.base64) {
            return fileInfo.base64;
        }

        if (fileInfo.previewUrl) {
            return config.resolveBackendPath(fileInfo.previewUrl);
        }
        
        return undefined;
    }, [fileInfo.base64, fileInfo.previewUrl]);

    return <>
        {previewUrl && <Image
            src={previewUrl}
            alt={fileInfo.fileName}
            size={size}
            onClick={() => setShowFileViewerDialog(true)} />}
        {showFileViewerDialog && <FileViewerDialog
            fileInfo={fileInfo}
            onClose={() => setShowFileViewerDialog(false)} />}
    </>;
}