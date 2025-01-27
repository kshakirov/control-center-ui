import {
    useState,
    useCallback,
    forwardRef
} from 'react';

import copy from 'copy-to-clipboard';

import {
    styled
} from '@mui/material/styles';

import {
    Button,
    ButtonGroup as MButtonGroup,
    Tooltip,
    Snackbar
} from '@mui/material';

import ContentCopyIcon from '@mui/icons-material/ContentCopy';

import {
    Link
} from 'react-router-dom';

const ButtonGroup = styled(MButtonGroup, {
    shouldForwardProp: prop => prop !== 'maxWidth'
})(({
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

const linkComponentRenderer = to => forwardRef((props, ref) => <Link ref={ref} to={to} target="_blank" {...props} role={undefined} />);

export default function Uuid({
    size = 'small',
    maxWidth = '100%',
    actionLink,
    onAction,
    actionTitle,
    children = ''
}) {
    const [copied, setCopied] = useState(false);

    const copy = useCallback(() => {
        copyTextToClipboard(children);
        setCopied(true);
    }, [children]);

    const action = useCallback(() => {
        if (onAction) {
            onAction(children);
        } else {
            copy();
        }
    }, [onAction, children, copy]);

    return <>
        <ButtonGroup maxWidth={maxWidth}>
            <Tooltip title="Copy to clipboard">
                <Button
                    size={size}
                    onClick={copy}
                >
                    <ContentCopyIcon fontSize="inherit" />
                </Button>
            </Tooltip>
            <Tooltip title={actionTitle? actionTitle : children}>
                <Button
                    size={size}
                    component={actionLink ? linkComponentRenderer(actionLink) : undefined}
                    onClick={!actionLink ? action : undefined}
                >
                    <StyledSpan>{children}</StyledSpan>
                </Button>
            </Tooltip>
        </ButtonGroup>
        <Snackbar
            message="Copied!"
            open={copied}
            autoHideDuration={1000}
            onClose={() => setCopied(false)} />
    </>;
}