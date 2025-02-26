import {
    useState,
    useCallback
} from 'react';

import {
    Stack,
    Box,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    IconButton,
    Paper,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

import FileUploadButton from '../../common/fileUpload/FileUploadButton';
import Autocomplete from '../../common/Autocomplete';

import fileUtils from '../../common/utils/file';

const DEFAULT_ARRAY = [];
const DEFAULT_CALLBACK = () => {};

const createCSVDataMappingId = (() => {
    let csvDataMappingCounter = 0;
    return () => `csv-data-mapping-id-${csvDataMappingCounter++}`;
})();

const createCSVData = (
    csv,
    attributes = DEFAULT_ARRAY
) => {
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

    return {
        headers: columns.map(column => ({
            id: column.id,
            name: column.name
        })),
        values: columns.reduce((result, column) => {
            result[column.id] = column.values;
            return result;
        }, {}),
        mappings: attributes.length > 0 ? [
            {
                id: createCSVDataMappingId(),
                attributeId: attributes[0].id,
                headerId: columns[0].id
            }
        ] : []
    };
};

export default function UploadEnumsFromCSVFile({
    disabled = false,
    attributes = DEFAULT_ARRAY,
    onApply = DEFAULT_CALLBACK
}) {
    const [csvData, setCSVData] = useState(undefined);
    const [applying, setApplying] = useState(false);

    const uploadFromCSVFile = useCallback(file => fileUtils
        .readFile(file)
        .then(csvAsText => fileUtils.parseCSV(csvAsText, false))
        .then(csvResult => {
            setCSVData(createCSVData(csvResult, attributes));
            setApplying(false);
        }).catch(error => console.error(error)), [attributes]);

    const addMapping = useCallback(() => {
        if (attributes.length === 0) {
            return;
        }

        setCSVData(csvData => ({
            ...csvData,
            mappings: [
                ...csvData.mappings,
                {
                    id: createCSVDataMappingId(),
                    attributeId: attributes[0].id,
                    headerId: csvData.headers[0].id
                }
            ]
        }));
    }, [attributes]);

    const changeMappings = useCallback((id, changedProperties) => setCSVData(csvData => ({
        ...csvData,
        mappings: csvData.mappings.map(mapping => id === mapping.id ? {
            ...mapping,
            ...(changedProperties || {})
        } : mapping)
    })), []);

    const removeMapping = useCallback(id => setCSVData(csvData => ({
        ...csvData,
        mappings: csvData.mappings.filter(mapping => mapping.id !== id)
    })), []);
    
    const handleClose = useCallback(() => {
        setCSVData(undefined);
        setApplying(false);
    }, []);

    const handleApply = useCallback(() => {
        setApplying(true);
        
        const applyResult = onApply(csvData.mappings.reduce((result, mapping) => {
            result[mapping.attributeId] = [...new Set(csvData.values[mapping.headerId])];
            return result;
        }, {}));

        if (applyResult instanceof Promise) {
            applyResult
                .then(handleClose)
                .catch(() => {}) // Ignore
                .finally(() => setApplying(false));
        } else {
            handleClose();
        }
    }, [csvData, onApply, handleClose]);

    return <>
        <FileUploadButton
            disabled={disabled}
            label="Upload enum values (CSV)"
            variant="outlined"
            accept=".csv"
            onSelect={uploadFromCSVFile} />
        {!!csvData && <Dialog maxWidth="md" open fullWidth onClose={!applying ? handleClose : undefined}>
            <DialogTitle>Upload enum values (CSV)</DialogTitle>
            <DialogContent dividers>
                <Stack spacing={1}>
                    <Box alignSelf="start">
                        <Button
                            size="small"
                            variant="outlined"
                            disabled={applying}
                            startIcon={<AddIcon fontSize="inherit" />}
                            onClick={addMapping}
                        >Add mapping</Button>
                    </Box>
                    <TableContainer component={Paper}>
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    <TableCell>Attribute</TableCell>
                                    <TableCell>CSV column</TableCell>
                                    <TableCell width={30}></TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {csvData.mappings.length === 0 && <TableRow key="empty-message-key">
                                    <TableCell colSpan={3}>The list of mappings is empty. Use the button above to add new mapping</TableCell>
                                </TableRow>}
                                {csvData.mappings.map(mapping => <TableRow key={mapping.id}>
                                    <TableCell>
                                        <Autocomplete
                                            disabled={applying}
                                            options={attributes}
                                            value={mapping.attributeId}
                                            onChange={attributeId => changeMappings(mapping.id, {
                                                attributeId
                                            })} />
                                    </TableCell>
                                    <TableCell>
                                        <Autocomplete
                                            disabled={applying}
                                            options={csvData.headers}
                                            value={mapping.headerId}
                                            onChange={headerId => changeMappings(mapping.id, {
                                                headerId
                                            })} />
                                    </TableCell>
                                    <TableCell>
                                        <IconButton
                                            size="small"
                                            color="error"
                                            disabled={applying}
                                            onClick={() => removeMapping(mapping.id)}
                                        >
                                            <DeleteIcon fontSize="inherit" />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>)}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Stack>
            </DialogContent>
            <DialogActions>
                <Button
                    size="small"
                    variant="contained"
                    disabled={csvData?.mappings?.length === 0 || applying}
                    onClick={handleApply}
                >Apply</Button>
                <Button
                    size="small"
                    variant="outlined"
                    disabled={applying}
                    onClick={handleClose}
                >Close</Button>
            </DialogActions>
        </Dialog>}
    </>;
};