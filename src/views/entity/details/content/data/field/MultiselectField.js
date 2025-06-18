import {
    useState,
    useCallback
} from 'react';

import {
    Stack,
    IconButton,
    Tooltip
} from '@mui/material';

import {
    Link
} from 'react-router-dom';

import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import ClearIcon from '@mui/icons-material/Clear';
import SettingsIcon from '@mui/icons-material/Settings';

import FormControlInput from '../../../../../common/FormControlInput';
import EntitiesReferenceDialog from '../../../../../common/entity/reference/EntitiesReferenceDialog';

import AuditButton from './common/audit/AuditButton';

import useValue from './hooks/useValue';

export default function MultiselectField({
    loading = false,
    disabled = false,
    item = {},
    onLoadEntities,
    onLoadAudits,
    onChange
}) {
    const canChooseReference = item.entityTypeId >= 0 && !!onLoadEntities;

    const [value, changeValue] = useValue(item, onChange);
    const [chooseReference, setChooseReference] = useState(false);

    const selectValue = useCallback(entity => {
        changeValue(entity ? {
            id: entity.id,
            preview: entity[item.previewMask] || entity.id
        } : null);
        setChooseReference(false);
    }, [changeValue, item.previewMask]);

    return <>
        <FormControlInput
            id={item.path}
            size="small"
            label={item.name}
            loading={loading}
            disabled
            helper={item.error}
            error={!!item.error}
            adornment={{
                end: <Stack direction="row">
                    {value?.id && <>
                        <Tooltip title="Open">
                            <Link to={`/entities/${item.entityTypeId}/${value.id}`}>
                                <IconButton
                                    color="primary"
                                    size="small"
                                    disabled={disabled}
                                >
                                    <OpenInNewIcon fontSize="small" />
                                </IconButton>
                            </Link>
                        </Tooltip>
                        <Tooltip title="Clear">
                            <IconButton
                                color="error"
                                size="small"
                                disabled={item.readOnly || loading || disabled}
                                onClick={() => changeValue(null)}
                            >
                                <ClearIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </>}
                    {canChooseReference && <Tooltip title="Select">
                        <IconButton
                            color="success"
                            size="small"
                            disabled={item.readOnly || loading || disabled}
                            onClick={() => setChooseReference(true)}
                        >
                            <SettingsIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>}
                    {onLoadAudits && <AuditButton
                        disabled={loading || disabled}
                        item={item}
                        onLoadAudits={onLoadAudits} />}
                </Stack>
            }}
            value={value?.preview || ''} />
        {chooseReference && <EntitiesReferenceDialog
            entityTypeId={item.entityTypeId}
            masks={item.masks}
            onLoadData={onLoadEntities}
            onClose={() => setChooseReference(false)}
            onSelect={selectValue} />}
    </>;
}