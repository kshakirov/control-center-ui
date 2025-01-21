import {
    useState,
    useCallback
} from 'react';

import {
    Stack,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button
} from '@mui/material';

import FileUploadButton from '../../../../common/fileUpload/FileUploadButton';
import CheckBox from '../../../../common/CheckBox';
import SingleSelect from '../../../../common/SingleSelect';

import fileUtils from '../../../../common/utils/file';

const createCSVData = (csv, searchHeaderName) => {
    if (!csv) {
        return undefined;
    }

    const columns = Object.entries(csv).map(([index, csvRow]) => ({
        id: parseInt(index),
        name: csvRow && csvRow.length > 0 ? csvRow[0] : '',
        values: (csvRow?.splice(1) || [])
            .filter(value => !!value)
            .map(value => value.trim())
            .filter(value => value.length > 0),
    }));

    if (columns.length === 0) {
        return undefined;
    }

    let selectedHeader;

    if (searchHeaderName) {
        const lcSearchHeaderName = searchHeaderName.toLowerCase();
        selectedHeader = columns.find(column => column.name.toLowerCase() === lcSearchHeaderName)?.id;
    }

    if (!selectedHeader) {
        selectedHeader = columns[0].id;
    }

    return {
        hasHeader: true,
        headers: columns.map(column => ({
            id: column.id,
            name: column.name
        })),
        selectedHeader,
        values: columns.reduce((result, column) => {
            result[column.id] = column.values;
            return result;
        }, {})
    };
};

export default function UploadFromCSVFile({
    disabled = false,
    searchHeaderName = undefined,
    onUpload = () => {}
}) {
    const [csvData, setCSVData] = useState(undefined);

    const uploadFromCSVFile = useCallback(file => fileUtils
        .readFile(file)
        .then(csvAsText => fileUtils.parseCSV(csvAsText, false))
        .then(csvResult => setCSVData(createCSVData(csvResult, searchHeaderName)))
        .catch(error => console.error(error)), [searchHeaderName]);
    
    const handleClose = useCallback(() => setCSVData(undefined), []);
    const handleUpload = useCallback(() => {
        const dataToUpload = (csvData.hasHeader ? csvData.values[csvData.selectedHeader] : [
            csvData.headers[0].name,
            ...csvData.values[0]
        ]);

        onUpload([...new Set(dataToUpload)]);

        handleClose();
    }, [csvData, onUpload, handleClose]);

    return <>
        <FileUploadButton
            disabled={disabled}
            label="Upload enum values (CSV)"
            variant="outlined"
            accept=".csv"
            onSelect={uploadFromCSVFile} />
        {!!csvData && <Dialog open fullWidth onClose={handleClose}>
            <DialogTitle>Upload enum values (CSV)</DialogTitle>
            <DialogContent dividers>
                <Stack spacing={1}>
                    <CheckBox
                        label="Has header"
                        defaultValue={csvData.hasHeader}
                        onChange={hasHeader => setCSVData(csvData => ({
                            ...csvData,
                            hasHeader: hasHeader
                        }))} />
                    <SingleSelect
                        label="Header"
                        disabled={!csvData.hasHeader}
                        menuItems={csvData.headers}
                        value={csvData.selectedHeader}
                        onChange={selectedHeader => setCSVData(csvData => ({
                            ...csvData,
                            selectedHeader: selectedHeader
                        }))} />
                </Stack>
            </DialogContent>
            <DialogActions>
                <Button
                    size="small"
                    variant="contained"
                    onClick={handleUpload}
                >Upload</Button>
                <Button
                    size="small"
                    variant="outlined"
                    onClick={handleClose}
                >Close</Button>
            </DialogActions>
        </Dialog>}
    </>;
};