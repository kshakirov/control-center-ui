import {
    useState,
    useMemo,
    useCallback
} from 'react';

import {
    Box,
    Stack,
    ToggleButtonGroup,
    ToggleButton,
    Button,
    Typography
} from '@mui/material';

import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import RefreshIcon from '@mui/icons-material/Refresh';
import DownloadIcon from '@mui/icons-material/Download';
import DeleteIcon from '@mui/icons-material/Delete';

import FormControlInput from '../../../common/FormControlInput';

import DataTable, {
    utils as dataTableUtils
} from '../../../common/dataTable/DataTableClient';

import CSVDeleteFileDialog from './CSVDeleteFileDialog';

import fileUtils from '../../../common/utils/file';
import csvExportUtils from '../utils/csvExport';

const DEFAULT_CALLBACK = () => {};

const DEFAULT_SORTS = [
    {
        field: 'updatedAt',
        direction: dataTableUtils.sort.DIRECTION.DESC
    }
];

const createColumns = (
    onDownload = DEFAULT_CALLBACK,
    onDelete = DEFAULT_CALLBACK
) => [
    {
        field: 'user',
        headerName: 'User'
    },
    {
        field: 'status',
        headerName: 'Status',
        width: 150
    },
    {
        type: dataTableUtils.column.TYPES.DATE,
        field: 'updatedAt',
        headerName: 'Updated at',
        width: 200
    },
    {
        field: 'size',
        headerName: 'Size',
        width: 150,
        valueFormatter: ({ value }) => fileUtils.formatSizeWithUnit(value)
    },
    {
        type: dataTableUtils.column.TYPES.ACTIONS,
        field: 'actions',
        width: 100,
        getActions: ({
            row
        }) => {
            const result = [];

            row.download && result.push({
                key: 'download',
                icon: <DownloadIcon fontSize="inherit" color="info" />,
                label: 'Download',
                onClick: () => onDownload(row)
            });

            row.delete && result.push({
                key: 'delete',
                icon: <DeleteIcon fontSize="inherit" color="error" />,
                label: 'Delete',
                onClick: () => onDelete(row)
            });

            return result;
        }
    }
];

export default function CSVExportFiles({
    loading = false,
    processing = false,
    selectedExportTypeEnabled = false,
    exportType = csvExportUtils.TYPES.SELECTED,
    batchSize = 100,
    exports = [],
    onExportTypeChange = DEFAULT_CALLBACK,
    onBatchSizeChange = DEFAULT_CALLBACK,
    onExport = DEFAULT_CALLBACK,
    onLoad = DEFAULT_CALLBACK,
    onDownload = DEFAULT_CALLBACK,
    onDelete = DEFAULT_CALLBACK
}) {
    const [exportToDelete, setExportToDelete] = useState(undefined);

    const markExportToDelete = useCallback(exportToDelete => setExportToDelete(exportToDelete), []);

    const doDownload = useCallback(exportToDownload => onDownload && onDownload(exportToDownload), [onDownload]);
    
    const doDelete = useCallback(() => {
        setExportToDelete(undefined);
        onDelete && onDelete(exportToDelete)
    }, [exportToDelete, onDelete]);

    const columns = useMemo(() => createColumns(doDownload, markExportToDelete), [doDownload, markExportToDelete]);

    const handleExportTypeChange = useCallback((_event, newExportType) => onExportTypeChange && onExportTypeChange(
        exportType => newExportType || exportType), [onExportTypeChange]);

    const handleBatchSizeChange = useCallback(batchSize => {
        if (!onBatchSizeChange) {
            return;
        }

        const parsedBatchSize = parseInt(batchSize);
        onBatchSizeChange(isNaN(parsedBatchSize) || parsedBatchSize < 0 ? 0 : parsedBatchSize);
    }, [onBatchSizeChange]);

    const dataTableSlots = {
        navigation: [
            <Typography
                key="title"
                variant="h6"
            >Exports</Typography>,
            <Button
                key="refresh"
                size="small"
                variant="outlined"
                color="success"
                startIcon={<RefreshIcon fontSize="small" />}
                disabled={loading || processing}
                onClick={onLoad}
            >Refresh</Button>
        ]
    };

    return <>
        <Stack spacing={1}>
            <ToggleButtonGroup
                size="small"
                color="primary"
                disabled={processing}
                value={exportType}
                exclusive
                onChange={handleExportTypeChange}
            >
                <ToggleButton
                    value={csvExportUtils.TYPES.SELECTED}
                    disabled={processing || !selectedExportTypeEnabled}
                >Only selected entities</ToggleButton>
                <ToggleButton value={csvExportUtils.TYPES.FILTERS}>All matching search filters</ToggleButton>
            </ToggleButtonGroup>
            <FormControlInput
                type="number"
                label="Batch size"
                disabled={processing}
                value={batchSize}
                onChange={handleBatchSizeChange} />
            <Box alignSelf="start">
                <Button
                    size="small"
                    variant="outlined"
                    startIcon={<CloudDownloadIcon fontSize="small" />}
                    disabled={processing}
                    onClick={onExport}
                >Export</Button>
            </Box>
            <DataTable
                loading={loading}
                disabled={loading || processing}
                columns={columns}
                rows={exports}
                defaultSorts={DEFAULT_SORTS}
                slots={dataTableSlots} />
        </Stack>
        {exportToDelete && <CSVDeleteFileDialog
            fileName={exportToDelete.fileName}
            onDelete={doDelete}
            onClose={() => setExportToDelete(undefined)} />}
    </>;
}