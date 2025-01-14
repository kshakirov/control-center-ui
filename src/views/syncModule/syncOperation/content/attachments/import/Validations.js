import {
    Stack
} from '@mui/material';

import Autocomplete from '../../../../../common/Autocomplete';

export default function Validations({
    loading = false,
    disabled = false,
    syncOperation = {},
    fileValidators = [],
    onChange = () => {}
}) {
    return <Stack spacing={1}>
        <Autocomplete
            label="Upload validator"
            clearable
            loading={loading}
            disabled={disabled}
            options={fileValidators}
            value={syncOperation.uploadValidatorId || null}
            onChange={uploadValidatorId => onChange({
                uploadValidatorId: uploadValidatorId
            })} />
    </Stack>
}