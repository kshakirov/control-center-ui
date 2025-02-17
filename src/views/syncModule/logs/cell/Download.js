import {
    useState,
    useCallback
} from "react";

import JsFileDownloader from 'js-file-downloader';

import {
    styled
} from '@mui/material/styles';

import {
    Button,
    Tooltip,
    Snackbar,
    Alert
} from '@mui/material';

import DownloadIcon from '@mui/icons-material/Download';

import axios from 'axios';

const ButtonText = styled(Button)(() => ({
    minWidth: 'unset',
    padding: 'unset',
    lineHeight: 'unset',
    textAlign: 'left'
}));

const DEFAULT = {
    name: 'Download',
    url: '/download',
    method: 'GET'
};

export default function Download({
    children = DEFAULT
}) {
    const [downloading, setDownloading] = useState(false);
    const [error, setError] = useState(undefined);

    const download = useCallback(() => {
        setDownloading(true);

        axios.request({
            responseType: 'blob',
            method: children.method || DEFAULT.method,
            url: children.url,
            data: children.body
        }).then(({
            data
        }) => new JsFileDownloader({
            url: window.URL.createObjectURL(data),
            filename: children.name
        }))
        .catch(error => setError(error.response?.data?.error || error.message))
        .finally(() => setDownloading(false));
    }, [children.name, children.url, children.method, children.body]);

    const closeError = useCallback(() => setError(undefined), []);

    return <span>
        <Tooltip title="Download">
            <ButtonText
                size="small"
                disabled={downloading}
                onClick={download}
                endIcon={<DownloadIcon fontSize="inherit" />}
            >{children.name || DEFAULT.name}</ButtonText>
        </Tooltip>
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </span>;
}