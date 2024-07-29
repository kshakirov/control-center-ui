import {
    useState,
    useMemo,
    useCallback
} from 'react';

import {
    IconButton
} from '@mui/material';

import {
    Search as SearchIcon
} from '@mui/icons-material';

import FormControlInput from '../../../../../common/FormControlInput';

import ReferenceDialog from './ReferenceDialog';

export default function Reference({
    loading = false,
    disabled = false,
    value = {},
    onChange = () => {},
    attributesResolver = () => Promise.resolve([])
}) {
    const [showDialog, setShowDialog] = useState(false);

    const displayValue = useMemo(() => `Reference - ${JSON.stringify(value)}`, [value]);

    const change = useCallback(newValue => {
        onChange && onChange(newValue);
        setShowDialog(false);
    }, [onChange]);

    return <>
        <FormControlInput
            disabled
            adornment={({
                end: <IconButton
                    color="warning"
                    disabled={loading || disabled}
                    onClick={() => setShowDialog(true)}
                >
                    <SearchIcon />
                </IconButton>
            })}
            value={displayValue} />
        {showDialog && <ReferenceDialog
            value={value}
            onChange={change}
            onClose={() => setShowDialog(false)}
            attributesResolver={attributesResolver} />}
    </>;
}