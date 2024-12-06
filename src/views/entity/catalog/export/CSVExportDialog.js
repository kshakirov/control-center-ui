import {
    useState,
    useEffect,
    useCallback
} from 'react';

import JsFileDownloader from 'js-file-downloader';

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Stack,
    Tabs,
    Tab,
    Button
} from '@mui/material';

import CSVExportFiles from './CSVExportFiles';
import CSVExportMapping from './CSVExportMapping';

import csvExportUtils from '../utils/csvExport';

const DEFAULT_CALLBACK = () => {};

export default function CSVExportDialog({
    columns = [],
    filters = {},
    selectedIds = new Set(),
    onExport = DEFAULT_CALLBACK,
    onLoad = DEFAULT_CALLBACK,
    onDownload = DEFAULT_CALLBACK,
    onDelete = DEFAULT_CALLBACK,
    onClose = DEFAULT_CALLBACK
}) {
    const [tabIndex, setTabIndex] = useState(0);
    const [exportType, setExportType] = useState(selectedIds.size > 0 ? csvExportUtils.TYPES.SELECTED : csvExportUtils.TYPES.FILTERS);
    const [batchSize, setBatchSize] = useState(100);
    const [mappings, setMappings] = useState(() => csvExportUtils.columnsToMappings(columns));
    const [processing, setProcessing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [exports, setExports] = useState([]);

    const process = useCallback((
        callback,
        params = [],
        onResult = DEFAULT_CALLBACK
    ) => {
        if (!callback) {
            return;
        }
        
        setProcessing(true);

        const result = callback(...params);
        if (result instanceof Promise) {
            return result
                .then(onResult)
                .catch(() => {}) // Ignore errors
                .finally(() => setProcessing(false));
        } else {
            onResult(result);
            setProcessing(false);
        }
    }, []);

    const doExport = useCallback(() => process(onExport, [
        csvExportUtils.prepareRequest(exportType, batchSize, mappings, filters, selectedIds)
    ], newExport => newExport && setExports(exports => exports.concat(newExport))), [
        process, onExport, exportType, batchSize, mappings, filters, selectedIds
    ]);

    const doDownload = useCallback(exportToDownload => process(onDownload, [
        exportToDownload
    ], result => result.data && result.fileName ? new JsFileDownloader({
        url: window.URL.createObjectURL(result.data),
        filename: result.fileName
    }) : new JsFileDownloader({
        url: result
    })), [
        process, onDownload
    ]);

    const doDelete = useCallback(exportToDelete => process(onDelete, [
        exportToDelete
    ], () => setExports(
        exports => exports.filter(exportItem => exportItem.id !== exportToDelete.id))
    ), [process, onDelete]);

    const doLoad = useCallback(() => {
        if (!onLoad) {
            return;
        }

        setLoading(true);

        const result = onLoad();
        if (result instanceof Promise) {
            result
                .then(setExports)
                .catch(() => {}) // Ignore errors
                .finally(() => setLoading(false));
        } else {
            setExports(result);
            setLoading(false);
        }
    }, [onLoad]);

    useEffect(() => {
        doLoad();
    }, [doLoad]);

    return <Dialog open maxWidth="md" fullWidth onClose={onClose}>
        <DialogTitle>Export to CSV</DialogTitle>
        <DialogContent dividers>
            <Stack spacing={1}>
                <Tabs value={tabIndex} onChange={(_event, newTabIndex) => setTabIndex(newTabIndex)}>
                    <Tab label="Files" />
                    <Tab label="Mapping" />
                </Tabs>
                {tabIndex === 0 && <CSVExportFiles
                    loading={loading}
                    processing={processing}
                    selectedExportTypeEnabled={selectedIds.size > 0}
                    exportType={exportType}
                    batchSize={batchSize}
                    exports={exports}
                    onExportTypeChange={setExportType}
                    onBatchSizeChange={setBatchSize}
                    onExport={doExport}
                    onLoad={doLoad}
                    onDownload={doDownload}
                    onDelete={doDelete} />}
                {tabIndex === 1 && <CSVExportMapping
                    processing={processing}
                    mappings={mappings}
                    onMappingsChange={setMappings} />}
            </Stack>
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="outlined"
                onClick={onClose}
            >Close</Button>
        </DialogActions>
    </Dialog>;
}