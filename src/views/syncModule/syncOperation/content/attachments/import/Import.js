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
    fileValidators = [],
    onChange = () => {},
    onUploadFile,
    onValidateFile,
    onRefreshFiles,
    onDownloadFile,
    onDeleteFile
}) {
    return <Box>
        <Grid container spacing={1}>
            <Grid item xs={12} md={4}>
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
            <Grid item xs={12} md={8}>
                <GridItem>
                    <Validations
                        loading={loading}
                        disabled={disabled}
                        syncOperation={syncOperation}
                        fileValidators={fileValidators}
                        onChange={onChange}
                        onValidateFile={onValidateFile}
                        onRefreshFiles={onRefreshFiles}
                        onDownloadFile={onDownloadFile}
                        onDeleteFile={onDeleteFile} />
                </GridItem>
            </Grid>
        </Grid>
    </Box>;
}