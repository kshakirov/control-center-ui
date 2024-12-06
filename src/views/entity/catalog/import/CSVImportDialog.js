import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    Paper,
    Stack,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Typography,
    LinearProgress,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Checkbox
} from '@mui/material';

import Autocomplete from '../../../common/Autocomplete';

import csvImportUtils from '../utils/csvImport';

const DEFAULT_CALLBACK = () => {};

export default function CSVImportDialog({
    file,
    onAttributsLoad = DEFAULT_CALLBACK,
    onImport = DEFAULT_CALLBACK,
    onClose = DEFAULT_CALLBACK
}) {
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [data, setData] = useState({});

    const doImport = useCallback(() => {
        if (!onImport) {
            return;
        }
        
        setProcessing(true);

        const result = onImport(data.mappings);
        if (result instanceof Promise) {
            return result
                .then(() => onClose())
                .catch(() => {}) // Ignore errors
                .finally(() => setProcessing(false));
        } else {
            onClose();
            setProcessing(false);
        }
    }, [onImport, onClose, data.mappings]);

    const changeDataMappings = useCallback((index, changedProperties) => setData(data => ({
        ...(data || {}),
        mappings: data.mappings.map((mapping, mappingIndex) => index === mappingIndex ? {
            ...mapping,
            ...(changedProperties || {})
        } : mapping)
    })), []);

    useEffect(() => {
        if (!onAttributsLoad) {
            setLoading(false);
        }

        onAttributsLoad()
            .then(attributes => csvImportUtils.prepareData(file, attributes))
            .then(setData)
            .finally(() => setLoading(false));
    }, [onAttributsLoad, file]);

    return <Dialog open maxWidth="md" fullWidth onClose={onClose}>
        <DialogTitle>Import from CSV</DialogTitle>
        <DialogContent dividers>
            <Stack spacing={1}>
                {file && <Typography
                    textAlign="left"
                >File: {file.name}</Typography>}
                <TableContainer component={Paper}>
                    {loading && <LinearProgress />}
                    <Table size="small">
                        <TableHead>
                            <TableRow>
                                <TableCell></TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Attribute</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {(data.mappings || []).map((mapping, index) => <TableRow key={mapping.path}>
                                <TableCell padding="checkbox">
                                    <Checkbox
                                        size="small"
                                        disabled={processing}
                                        checked={mapping.export}
                                        onChange={event => changeDataMappings(index, {
                                            export: event.target.checked
                                        })} />
                                </TableCell>
                                <TableCell>{mapping.name}</TableCell>
                                <TableCell>
                                    <Autocomplete
                                        disabled={processing}
                                        options={data.attributes || []}
                                        value={mapping.attributeId}
                                        onChange={attributeId => changeDataMappings(index, {
                                            attributeId
                                        })} />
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
                disabled={(data.mappings?.length || 0) === 0 || loading || processing}
                onClick={doImport}
            >Import</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={onClose}
            >Close</Button>
        </DialogActions>
    </Dialog>;
}