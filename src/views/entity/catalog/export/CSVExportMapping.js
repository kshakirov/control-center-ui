import {
    useCallback
} from 'react';

import {
    Paper,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Checkbox
} from '@mui/material';

import FormControlInput from '../../../common/FormControlInput';

const DEFAULT_CALLBACK = () => {};

export default function CSVExportMapping({
    processing = false,
    mappings = [],
    onMappingsChange = DEFAULT_CALLBACK
}) {
    const changeMappings = useCallback((index, changedProperties) => onMappingsChange(
        mappings => mappings.map((mapping, mappingIndex) => index === mappingIndex ? {
            ...mapping,
            ...(changedProperties || {})
        } : mapping)
    ), [onMappingsChange]);

    return <TableContainer component={Paper}>
        <Table size="small">
            <TableHead>
                <TableRow>
                    <TableCell></TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>CSV column</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {mappings.map((mapping, index) => <TableRow key={mapping.path}>
                    <TableCell padding="checkbox">
                        <Checkbox
                            size="small"
                            disabled={processing}
                            checked={mapping.export}
                            onChange={event => changeMappings(index, {
                                export: event.target.checked
                            })} />
                    </TableCell>
                    <TableCell>{mapping.name}</TableCell>
                    <TableCell>
                        <FormControlInput
                            disabled={processing}
                            value={mapping.output}
                            onChange={output => changeMappings(index, {
                                output
                            })} />
                    </TableCell>
                </TableRow>)}
            </TableBody>
        </Table>
    </TableContainer>;
};