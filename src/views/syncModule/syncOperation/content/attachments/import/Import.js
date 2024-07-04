import {
    Box,
    Grid
} from '@mui/material';

import GridItem from '../../../../../common/GridItem';

import Settings from './Settings';
import Validations from './Validations';

export default function Import({
    loading = false,
    disabled = false,
    syncOperation = {},
    onChange = () => {},
    onUploadFile,
    onDownloadFile
}) {
    return <Box>
        <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
                <GridItem>
                    <Settings
                        loading={loading}
                        disabled={disabled}
                        syncOperation={syncOperation}
                        onChange={onChange}
                        onUploadFile={onUploadFile}
                        onDownloadFile={onDownloadFile} />
                </GridItem>
            </Grid>
            <Grid item xs={12} md={6}>
                <GridItem>
                    <Validations
                        loading={loading}
                        disabled={disabled}
                        syncOperation={syncOperation}
                        onChange={onChange} />
                </GridItem>
            </Grid>
        </Grid>
    </Box>;
}