import {
    useState,
} from 'react';

import copy from 'copy-to-clipboard';

import {
    styled
} from '@mui/material/styles';

import {
    Button,
    Tooltip,
    Snackbar
} from '@mui/material';

import ContentCopyIcon from '@mui/icons-material/ContentCopy';

const StyledSpan = styled('span')(() => ({
    maxWidth: '100px',
    textWrap: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    textTransform: 'initial'
}));

const copyTextToClipboard = text => {
    copy(text);

    // Native browser solution
    /* if ('clipboard' in navigator) {
        return await navigator.clipboard.writeText(text);
    } else {
        return document.execCommand('copy', true, text);
    } */
}

export default function UuidValue({
    children = ''
}) {
    const [copied, setCopied] = useState(false);

    return <>
        <Tooltip title={children}>
            <Button
                startIcon={<ContentCopyIcon />}
                onClick={() => {
                    copyTextToClipboard(children);
                    setCopied(true);
                }}
            >
                <StyledSpan>{children}</StyledSpan>
            </Button>
        </Tooltip>
        <Snackbar
            message="Copied!"
            open={copied}
            autoHideDuration={1000}
            onClose={() => setCopied(false)} />
    </>;
}