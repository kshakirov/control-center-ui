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

import attributeChainUtils from '../../../../../common/utils/attributeChain';

export default function Reference({
    loading = false,
    disabled = false,
    value = {},
    entityTypes = [],
    inputEntityTypeId = -1,
    inputAttributes = [],
    searchState = false,
    onChange = () => {},
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
}) {
    const [showDialog, setShowDialog] = useState(false);

    const displayValue = useMemo(() => {
        if (!value) {
            return '';
        }

        const entityType = value.entityTypeId ? entityTypes.find(entityType => entityType.id === value.entityTypeId) : value.entityTypeId;

        return entityType && value.return ? `${entityType.name || entityType} => ${attributeChainUtils.formatChain(value.return)}` : '';
    }, [value, entityTypes]);

    const change = useCallback(newValue => {
        onChange && onChange(newValue);
        setShowDialog(false);
    }, [onChange]);

    return <>
        <FormControlInput
            disabled
            highlight={searchState}
            adornment={({
                end: <IconButton
                    size="small"
                    color="warning"
                    disabled={loading || disabled}
                    onClick={() => setShowDialog(true)}
                >
                    <SearchIcon fontSize="inherit" />
                </IconButton>
            })}
            value={displayValue} />
        {showDialog && <ReferenceDialog
            value={value}
            entityTypes={entityTypes}
            inputEntityTypeId={inputEntityTypeId}
            inputAttributes={inputAttributes}
            onChange={change}
            onClose={() => setShowDialog(false)}
            attributesResolver={attributesResolver} />}
    </>;
}