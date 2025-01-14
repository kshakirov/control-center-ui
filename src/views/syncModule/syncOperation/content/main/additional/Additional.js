import {
    Stack,
    Box,
    Typography
} from '@mui/material';

import FormControlInput from '../../../../../common/FormControlInput';
import CheckBox from '../../../../../common/CheckBox';

// import pipeUtils from '../../../utils/pipe';
import typeUtils from '../../../utils/type';

export default function General({
    loading = false,
    disabled = false,
    syncOperation = {},
    // pipes = [],
    onChange = () => {}
}) {
    // We allow these options for all types (temporary solution)
    /*const pipe = useMemo(
        () => pipeUtils.getOneById(pipes, syncOperation.pipeId), [pipes, syncOperation.pipeId]);*/

    return <Stack spacing={1}>
        <FormControlInput
            id="sync-operation-description"
            label="Description"
            multiline
            loading={loading}
            disabled={disabled}
            value={syncOperation.description}
            onChange={description => onChange({
                description: description
            })} />
        {syncOperation.type === typeUtils.TYPES.OPERATION.id && <Box>
            <Typography variant="caption">Please note that the options below only work for importing into PIMS</Typography>
            <CheckBox
                label="Update only"
                title="No new entities will be created, only existing ones will be updated. Exclusive with 'register futures'."
                loading={loading}
                disabled={disabled}
                defaultValue={syncOperation.updateOnly || false}
                onChange={updateOnly => onChange({
                    updateOnly: updateOnly
                })} />
            <CheckBox
                label="Join arrays"
                title="Normally array attributes are overwritten entirely during an operation. However sometimes arrays in data source are represented as the same entity submitted multiple times with different field values. Operations with this joinArrays set to true will update existing arrays by adding values to them instead of overwriting."
                loading={loading}
                disabled={disabled}
                defaultValue={syncOperation.joinArrays || false}
                onChange={joinArrays => onChange({
                    joinArrays: joinArrays
                })} />
            <CheckBox
                label="Require approval"
                title="If set to true, entity updates will not be applied until reviewed and approved by an administrator."
                loading={loading}
                disabled={disabled}
                defaultValue={syncOperation.requireApproval || false}
                onChange={requireApproval => onChange({
                    requireApproval: requireApproval
                })} />
            {syncOperation.uploadValidatorId && <CheckBox
                label="Use upload validator"
                title="Configured validation script will be run on uploaded file and validation result will be used as the import data source."
                loading={loading}
                disabled={disabled}
                defaultValue={syncOperation.useValidatedFile || false}
                onChange={useValidatedFile => onChange({
                    useValidatedFile: useValidatedFile
                })} />}
        </Box>}
    </Stack>;
}