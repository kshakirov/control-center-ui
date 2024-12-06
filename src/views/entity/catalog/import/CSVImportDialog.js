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

import AttributeChain from '../../../common/attributeChain/AttributeChain';
import CheckBox from '../../../common/CheckBox';
import TextWrapper from '../../../common/dataTable/common/TextWrapper';

import attributeChainUtils from '../../../common/utils/attributeChain';

import csvImportUtils from '../utils/csvImport';

const DEFAULT_CALLBACK = () => {};

export default function CSVImportDialog({
    file,
    attributeChainAttributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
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

        const result = onImport(file, csvImportUtils.prepareRequest(data));
        if (result instanceof Promise) {
            return result
                .then(() => onClose())
                .catch(() => {}) // Ignore errors
                .finally(() => setProcessing(false));
        } else {
            onClose();
            setProcessing(false);
        }
    }, [onImport, onClose, file, data]);

    const changeDataRequireApproval = useCallback(requireApproval => setData(data => ({
        ...data,
        requireApproval
    })), []);

    const changeDataMappings = useCallback((index, changedProperties) => setData(data => ({
        ...(data || {}),
        mappings: data.mappings.map((mapping, mappingIndex) => index === mappingIndex ? {
            ...mapping,
            ...(changedProperties || {})
        } : mapping)
    })), []);

    const changeDataMappingsAttributeChain = useCallback((dataMappingIndex, {
        chain,
        index,
        newAttributeId
    }) => {
        return attributeChainUtils.updateChain(attributeChainAttributesResolver, chain, index, newAttributeId)
            .then(newValue => changeDataMappings(dataMappingIndex, {
                attributeChain: newValue
            }))
            .catch(error => console.log(error));
    }, [attributeChainAttributesResolver, changeDataMappings]);

    useEffect(() => {
        if (!onAttributsLoad) {
            setLoading(false);
        }

        onAttributsLoad()
            .then(attributes => csvImportUtils.prepareData(file, attributes, attributeChainAttributesResolver))
            .then(setData)
            .finally(() => setLoading(false));
    }, [onAttributsLoad, file, attributeChainAttributesResolver]);

    console.log(data, 'data');
    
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
                                <TableCell width={50}></TableCell>
                                <TableCell width={150}>Name</TableCell>
                                <TableCell>Attribute</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {(data.mappings || []).map((mapping, index) => <TableRow key={mapping.path}>
                                <TableCell padding="checkbox" width={50}>
                                    <Checkbox
                                        size="small"
                                        disabled={processing}
                                        checked={mapping.export}
                                        onChange={event => changeDataMappings(index, {
                                            export: event.target.checked
                                        })} />
                                </TableCell>
                                <TableCell width={150}>
                                    <TextWrapper title={mapping.name}>{mapping.name}</TextWrapper>
                                </TableCell>
                                <TableCell>
                                    <AttributeChain
                                        inline
                                        disabled={processing}
                                        value={mapping.attributeChain}
                                        onChange={changeEvent => changeDataMappingsAttributeChain(index, changeEvent)} />
                                </TableCell>
                            </TableRow>)}
                        </TableBody>
                    </Table>
                </TableContainer>
                {!loading && <CheckBox
                    label="Require approval"
                    disabled={processing}
                    defaultValue={data.requireApproval}
                    onChange={changeDataRequireApproval} />}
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