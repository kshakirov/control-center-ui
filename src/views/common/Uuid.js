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

const StyledSpan = styled('span')(({
    maxWidth
}) => ({
    textWrap: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    textTransform: 'initial',
    ...(maxWidth ? {
        maxWidth: maxWidth
    } : {})
}));

const copyTextToClipboard = text => copy(text);

export default function Uuid({
    size = 'small',
    children = '',
    maxWidth = undefined
}) {
    const [copied, setCopied] = useState(false);

    return <>
        <Tooltip title={children}>
            <Button
                size={size}
                startIcon={<ContentCopyIcon fontSize="inherit" />}
                onClick={() => {
                    copyTextToClipboard(children);
                    setCopied(true);
                }}
            >
                <StyledSpan maxWidth={maxWidth}>{children}</StyledSpan>
            </Button>
        </Tooltip>
        <Snackbar
            message="Copied!"
            open={copied}
            autoHideDuration={1000}
            onClose={() => setCopied(false)} />
    </>;
}