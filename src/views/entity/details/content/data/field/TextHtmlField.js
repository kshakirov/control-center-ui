import {
    useMemo
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Stack,
    Typography,
    FormHelperText
} from '@mui/material';

import JoditEditor from 'jodit-react';

import AuditButton from './common/audit/AuditButton';

import useValue from './hooks/useValue';

const Wrapper = styled(Stack)(() => ({
    textAlign: 'left'
}));

export default function TextHtmlField({
    loading = false,
    disabled = false,
    item = {},
    onLoadAudits,
    onChange
}) {
    const [value, changeValue] = useValue(item, onChange);

    const config = useMemo(() => ({
        minHeight: 300,
        readonly: item.readOnly || loading || disabled
    }), [item.readOnly, loading, disabled]);

    return <Wrapper spacing={0.5}>
        <Stack direction="row" alignItems="center" spacing={0.5} flexWrap="wrap" useFlexGap>
            <Typography variant="subtitle1">{item.name}</Typography>
            {onLoadAudits && <AuditButton
                disabled={loading || disabled}
                item={item}
                onLoadAudits={onLoadAudits} />}
        </Stack>
        {item.errors && <Stack>
            {item.errors.map(error => <FormHelperText key={error} error>{error}</FormHelperText>)}
        </Stack>}
        <JoditEditor
            config={config}
            value={value || ''}
            onChange={changeValue}
        />
    </Wrapper>;
}