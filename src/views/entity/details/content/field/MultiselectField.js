import {
    useState,
    useCallback
} from 'react';

import {
    Stack,
    IconButton,
    Tooltip
} from '@mui/material';

import ClearIcon from '@mui/icons-material/Clear';
import SettingsIcon from '@mui/icons-material/Settings';

import FormControlInput from '../../../../common/FormControlInput';
import EntitiesReferenceDialog from '../../../../common/entity/reference/EntitiesReferenceDialog';

import AuditButton from './common/audit/AuditButton';

import useValue from './hooks/useValue';

export default function MultiselectField({
    loading = false,
    disabled = false,
    item = {},
    onLoadEntities,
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
                    {value?.id && <Tooltip title="Clear">
                        <IconButton
                            size="small"
                            disabled={disabled}
                            onClick={() => changeValue(null)}
                        >
                            <ClearIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>}
                    {canChooseReference && <Tooltip title="Select">
                        <IconButton
                            size="small"
                            disabled={disabled}
                            onClick={() => setChooseReference(true)}
                        >
                            <SettingsIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>}
                    <AuditButton
                        disabled={loading || disabled} />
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