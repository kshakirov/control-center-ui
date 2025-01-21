import {
    Box,
    Grid
} from '@mui/material';

import GridItem from '../../../common/GridItem.js';

import Settings from "./settings/Settings";
import Test from "./test/Test";
import Validations from "./validations/Validations";

import typeUtils from '../utils/type.js';

export default function Main({
    loading = false,
    disabled = false,
    converter = {},
    validationState = {},
    onChange = () => {},
    onUploadFile,
    onValidateFile,
    onRefreshFiles,
    onDownloadFile,
    onDeleteFile
}) {
    return <Box>
        <Grid container spacing={1}>
            <Grid item xs={12} md={6}>
                <GridItem>
                    <Settings
                        loading={loading}
                        disabled={disabled}
                        converter={converter}
                        validationState={validationState}
                        onChange={onChange} />
                </GridItem>
            </Grid>
            <Grid item xs={12} md={6}>
                <GridItem>
                    {converter.type !== typeUtils.TYPES.FILE_VALIDATOR.id && <Test
                        loading={loading}
                        disabled={disabled}
                        converter={converter}
                        onChange={onChange} />}
                    {converter.type === typeUtils.TYPES.FILE_VALIDATOR.id && <Validations
                        loading={loading}
                        disabled={disabled}
                        converter={converter}
                        onChange={onChange}
                        onUploadFile={onUploadFile}
                        onValidateFile={onValidateFile}
                        onRefreshFiles={onRefreshFiles}
                        onDownloadFile={onDownloadFile}
                        onDeleteFile={onDeleteFile} />}
                </GridItem>
            </Grid>
        </Grid>
    </Box>;
};