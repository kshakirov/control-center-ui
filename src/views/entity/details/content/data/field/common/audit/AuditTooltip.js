import {
    useState,
    useMemo,
    useCallback
} from 'react';

import {
    IconButton,
    Tooltip
} from '@mui/material';

import {
    styled
} from '@mui/material/styles';

import InfoIcon from '@mui/icons-material/Info';

import AuditsDialog from '../../../../audit/AuditsDialog';

const IconWrapper = styled('span')(({
    top = false
}) => ({
    ...(top ? {
        alignSelf: 'start'
    } : {})
}));

export default function AuditButton({
    top = false,
    disabled = false,
    item = {},
    children,
    onLoadAudits
}) {
    const [showDialog, setShowDialog] = useState(false);

    const dialogTitle = useMemo(() => `${item.name} audits`, [item.name]);

    const loadAudits = useCallback(request => onLoadAudits && onLoadAudits({
        ...request,
        attributeId: parseInt(item.attributeId)
    }), [onLoadAudits, item.attributeId]);

    return <>
        <Tooltip
            arrow
            placement="bottom-end"
            title={<IconWrapper top={top}>
                <IconButton
                    size="small"
                    disabled={disabled}
                    onClick={() => setShowDialog(true)}
                >
                    <InfoIcon fontSize="small" />
                </IconButton>
            </IconWrapper>}
        >{children}</Tooltip>
        {showDialog && <AuditsDialog
            title={dialogTitle}
            onLoadAudits={loadAudits}
            onClose={() => setShowDialog(false)} />}
    </>;
}