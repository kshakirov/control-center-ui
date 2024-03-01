
import {
    Box,
    Grid
} from '@mui/material';

import CheckBox from '../../../../common/CheckBox';

export default function Constraints({
    loading = false,
    disabled = false,
    constraints = {},
    onChange = () => {}
}) {
    return <Box>
        <Grid container>
            <Grid item xs={12} md={6}>
                <CheckBox
                    label="Indexed"
                    loading={loading}
                    disabled={disabled}
                    defaultValue={constraints.indexed || false}
                    onChange={indexed => onChange({
                        indexed: indexed
                    })} />
            </Grid>
            <Grid item xs={12} md={6}>
                <CheckBox
                    label="Unique"
                    loading={loading}
                    disabled={disabled}
                    defaultValue={constraints.unique || false}
                    onChange={unique => onChange({
                        unique: unique
                    })} />
            </Grid>
            <Grid item xs={12} md={6}>
                <CheckBox
                    label="Required"
                    loading={loading}
                    disabled={disabled}
                    defaultValue={constraints.required || false}
                    onChange={required => onChange({
                        required: required
                    })} />
            </Grid>
            <Grid item xs={12} md={6}>
                <CheckBox
                    label="Read only"
                    loading={loading}
                    disabled={disabled}
                    defaultValue={constraints.readOnly || false}
                    onChange={readOnly => onChange({
                        readOnly: readOnly
                    })} />
                </Grid>
        </Grid>
    </Box>;
}