import {
    useState,
} from 'react';

import copy from 'copy-to-clipboard';

import {
    styled
} from '@mui/material/styles';

import {
    Button as MButton,
    Tooltip,
    Snackbar
} from '@mui/material';

import ContentCopyIcon from '@mui/icons-material/ContentCopy';

const Button = styled(MButton)(({
    maxWidth
}) => (maxWidth ? {
    maxWidth: maxWidth
} : {}));

const StyledSpan = styled('span')(() => ({
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    textTransform: 'initial'
}));

const copyTextToClipboard = text => copy(text);

export default function Uuid({
    size = 'small',
    useTitle = true,
    children = '',
    maxWidth = '100%'
}) {
    const [copied, setCopied] = useState(false);

    const body = <Button
        size={size}
        maxWidth={maxWidth}
        startIcon={<ContentCopyIcon fontSize="inherit" />}
        onClick={() => {
            copyTextToClipboard(children);
            setCopied(true);
        }}
    >
        <StyledSpan>{children}</StyledSpan>
    </Button>;

    return <>
        {useTitle ? <Tooltip title={children}>{body}</Tooltip> : body}
        <Snackbar
            message="Copied!"
            open={copied}
            autoHideDuration={1000}
            onClose={() => setCopied(false)} />
    </>;
}