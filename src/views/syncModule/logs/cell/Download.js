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
    Tooltip
} from '@mui/material';

import DownloadIcon from '@mui/icons-material/Download';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../common/Message';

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
    const [messageData, setMessageData] = useState(undefined);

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
        .catch(error => setMessageData({
            severity: MESSAGE_SEVERITY.ERROR,
            text: error.response?.data?.error || error.message
        }))
        .finally(() => setDownloading(false));
    }, [children.name, children.url, children.method, children.body]);
        
    const closeMessage = useCallback(() => setMessageData(undefined), []);

    return <span>
        <Tooltip title="Download">
            <ButtonText
                size="small"
                disabled={downloading}
                onClick={download}
                endIcon={<DownloadIcon fontSize="inherit" />}
            >{children.name || DEFAULT.name}</ButtonText>
        </Tooltip>
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </span>;
}