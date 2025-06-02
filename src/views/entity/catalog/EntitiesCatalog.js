import {
    useState,
    useCallback,
    useEffect
} from 'react';

import {
    Badge,
    Box,
    Stack,
    Container,
    Paper,
    Button,
    Typography
} from '@mui/material';

import {
    Link
} from "react-router-dom";

import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import SettingsIcon from '@mui/icons-material/Settings';

import AppBar from "../../common/appBar/AppBar";
import Navigation from "../../common/navigation/Navigation";
import LineSeparator from "../../common/LineSeparator";
import Autocomplete  from '../../common/Autocomplete';
import FileUploadButton from '../../common/fileUpload/FileUploadButton';

import Favorite, {
    utils as favoriteUtils
} from "../../common/favorite/Favorite";

import EntitiesCatalogData, {
    DEFAULT_PAGINATION as DATA_DEFAULT_PAGINATION
} from '../../common/entity/catalog/EntitiesCatalog';

import AttributeSetAdvancedDialog from './attributeSet/AttributeSetAdvancedDialog';
import CSVExportDialog from './export/CSVExportDialog';
import CSVImportDialog from './import/CSVImportDialog';

import attributeChainUtils from '../../common/utils/attributeChain';

const DEFAULT_CALLBACK = () => {};

const DEFAULT_ENTITY_TYPE_CONTEXT = {
    loading: false,
    options: [],
    currentId: -1,
    onCurrentIdChange: DEFAULT_CALLBACK
};

const DEFAULT_ATTRIBUTE_SET_CONTEXT = {
    loading: false,
    options: [],
    currentId: -1,
    onCurrentIdChange: DEFAULT_CALLBACK
};

const DEFAULT_MASKS_CONTEXT = {
    active: false,
    entityType: undefined,
    attributeSet: undefined,
    attributeChainAttributesResolver: attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    onDataLoad: DEFAULT_CALLBACK,
    onSave: DEFAULT_CALLBACK,
    onApply: DEFAULT_CALLBACK
};

const DEFAULT_DATA_CONTEXT = {
    loading: false,
    data: {
        columns: [],
        filters: {},
        entities: [],
        pagination: DATA_DEFAULT_PAGINATION
    },
    onParamsChange: DEFAULT_CALLBACK
};

const DEFAULT_CSV_EXPORT_CONTEXT = {
    onExport: DEFAULT_CALLBACK,
    onLoad: DEFAULT_CALLBACK,
    onDownload: DEFAULT_CALLBACK,
    onDelete: DEFAULT_CALLBACK
};

const DEFAULT_CSV_IMPORT_CONTEXT = {
    attributeChainAttributesResolver: attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    onAttributesLoad: DEFAULT_CALLBACK,
    onImport: DEFAULT_CALLBACK
};

export {
    DATA_DEFAULT_PAGINATION
};

export default function EntitiesCatalog({
    title = 'Entities',
    menu,
    favoriteContext,
    entityTypeContext = DEFAULT_ENTITY_TYPE_CONTEXT,
    attributeSetContext = DEFAULT_ATTRIBUTE_SET_CONTEXT,
    masksContext = DEFAULT_MASKS_CONTEXT,
    dataContext = DEFAULT_DATA_CONTEXT,
    csvExportContext = DEFAULT_CSV_EXPORT_CONTEXT,
    csvImportContext = DEFAULT_CSV_IMPORT_CONTEXT
}) {
    const [selectedIds, setSelectedIds] = useState(() => new Set());
    const [attributeSetAdvanced, setAttributeSetAdvanced] = useState(false);
    const [csvExport, setCSVExport] = useState(false);
    const [csvImportFile, setCSVImportFile] = useState(undefined);

    const select = useCallback((entity, value) => setSelectedIds(selectedIds => {
        if (value) {
            selectedIds.add(entity.id)
        } else {
            selectedIds.delete(entity.id);
        }

        return new Set(selectedIds);
    }), []);

    const closeAttributeSetAdvanced = useCallback(() => setAttributeSetAdvanced(false), []);
    const closeCSVExport = useCallback(() => setCSVExport(false), []);
    const closeCSVImport = useCallback(() => setCSVImportFile(undefined), []);

    const onDataParamsChange = dataContext.onParamsChange || DEFAULT_DATA_CONTEXT.onParamsChange;

    const changeDataFilters = useCallback(newFilters => onDataParamsChange(oldDataParams => ({
        ...oldDataParams,
        filters: (newFilters instanceof Function ? newFilters(oldDataParams.filters || {}) : newFilters)
    })), [onDataParamsChange]);

    const resetDataFilters = useCallback(() => changeDataFilters({}), [changeDataFilters]);

    const changeDataPagination = useCallback(newPagination => onDataParamsChange(oldDataParams => ({
        ...oldDataParams,
        pagination: (newPagination instanceof Function ? newPagination(oldDataParams.pagination || DATA_DEFAULT_PAGINATION) : newPagination)
    })), [onDataParamsChange]);

    useEffect(() => {
        setSelectedIds(new Set());
    }, [dataContext.data?.entities]);

    return <>
        <Stack spacing={1} marginBottom={1}>
            <AppBar menu={menu} />
            <Box>
                <Container maxWidth={false}>
                    <Paper>
                        <Stack spacing={1} paddingTop={1}>
                            <Navigation
                                paddingLeft={2}
                                paddingRight={2}
                            >
                                <Stack
                                    useFlexGap
                                    direction="row"
                                    alignItems="center"
                                    spacing={0.5}
                                >
                                    <Typography variant="h5">{title}</Typography>
                                    {favoriteContext && <Favorite
                                        loading={favoriteContext.loading || false}
                                        disabled={favoriteContext.disabled || false}
                                        value={favoriteContext.value || false}
                                        onAdd={favoriteContext.add || favoriteUtils.DEFAULT_ON_ADD}
                                        onRemove={favoriteContext.remove || favoriteUtils.DEFAULT_ON_REMOVE} />}
                                </Stack>
                                <Stack direction="row" width="100%" spacing={1}>
                                    <Autocomplete
                                        label="Entity type"
                                        size="small"
                                        loading={entityTypeContext.loading}
                                        value={entityTypeContext.currentId}
                                        options={entityTypeContext.options || DEFAULT_ENTITY_TYPE_CONTEXT.options}
                                        onChange={entityTypeContext.onCurrentIdChange} />
                                    <Autocomplete
                                        label="Attribute set"
                                        size="small"
                                        loading={attributeSetContext.loading}
                                        value={attributeSetContext.currentId}
                                        options={attributeSetContext.options || DEFAULT_ATTRIBUTE_SET_CONTEXT.options}
                                        onChange={attributeSetContext.onCurrentIdChange} />
                                    <Button
                                        size="small"
                                        variant="outlined"
                                        disabled={attributeSetContext.loading}
                                        onClick={() => setAttributeSetAdvanced(true)}
                                    >
                                        <Badge
                                            variant="dot"
                                            color="warning"
                                            invisible={!masksContext.active}
                                        >
                                            <SettingsIcon fontSize="small" />
                                        </Badge>
                                    </Button>
                                </Stack>
                                <Button
                                    size="small"
                                    variant="contained"
                                    component={Link}
                                    startIcon={<AddIcon fontSize="small" />}
                                    disabled={entityTypeContext.loading}
                                    to={`/entities/${entityTypeContext.currentId}/new`}
                                >New</Button>
                                <Button
                                    size="small"
                                    variant="outlined"
                                    color="warning"
                                    startIcon={<RefreshIcon fontSize="small" />}
                                    disabled={entityTypeContext.loading || attributeSetContext.loading || dataContext.loading}
                                    onClick={resetDataFilters}
                                >Clear</Button>
                                <Button
                                    size="small"
                                    variant="outlined"
                                    color="success"
                                    startIcon={<CloudDownloadIcon fontSize="small" />}
                                    disabled={entityTypeContext.loading || attributeSetContext.loading || dataContext.loading}
                                    onClick={() => setCSVExport(true)}
                                >Export CSV</Button>
                                <FileUploadButton
                                    disabled={entityTypeContext.loading || attributeSetContext.loading || dataContext.loading}
                                    label="Import CSV"
                                    variant="outlined"
                                    color="secondary"
                                    accept=".csv"
                                    onSelect={setCSVImportFile} />
                            </Navigation>
                            <LineSeparator>
                                <EntitiesCatalogData
                                    loading={dataContext.loading}
                                    entityTypeId={entityTypeContext.currentId}
                                    selectedIds={selectedIds}
                                    columns={dataContext.data?.columns || DEFAULT_DATA_CONTEXT.data.columns}
                                    filters={dataContext.data?.filters || DEFAULT_DATA_CONTEXT.data.filters}
                                    entities={dataContext.data?.entities || DEFAULT_DATA_CONTEXT.data.entities}
                                    pagination={dataContext.data?.pagination || DEFAULT_DATA_CONTEXT.data.pagination}
                                    onSelect={select}
                                    onFiltersChange={changeDataFilters}
                                    onPaginationChange={changeDataPagination} />
                            </LineSeparator>
                        </Stack>
                    </Paper>
                </Container>
            </Box>
        </Stack>
        {attributeSetAdvanced && <AttributeSetAdvancedDialog
            active={masksContext.active || DEFAULT_MASKS_CONTEXT.active}
            entityType={masksContext.entityType || DEFAULT_MASKS_CONTEXT.entityType}
            attributeSet={masksContext.attributeSet || DEFAULT_MASKS_CONTEXT.attributeSet}
            attributeChainAttributesResolver={masksContext.attributeChainAttributesResolver || DEFAULT_MASKS_CONTEXT.attributeChainAttributesResolver}
            onDataLoad={masksContext.onDataLoad || DEFAULT_MASKS_CONTEXT.onDataLoad}
            onApply={masksContext.onApply || DEFAULT_MASKS_CONTEXT.onApply}
            onSave={masksContext.onSave || DEFAULT_MASKS_CONTEXT.onSave}
            onClose={closeAttributeSetAdvanced} />}
        {csvExport && <CSVExportDialog
            columns={dataContext.data?.columns || DEFAULT_DATA_CONTEXT.data.columns}
            filters={dataContext.data?.filters || DEFAULT_DATA_CONTEXT.data.filters}
            selectedIds={selectedIds}
            onExport={csvExportContext.onExport || DEFAULT_CSV_EXPORT_CONTEXT.onExport}
            onLoad={csvExportContext.onLoad || DEFAULT_CSV_EXPORT_CONTEXT.onLoad}
            onDownload={csvExportContext.onDownload || DEFAULT_CSV_EXPORT_CONTEXT.onDownload}
            onDelete={csvExportContext.onDelete || DEFAULT_CSV_EXPORT_CONTEXT.onDelete}
            onClose={closeCSVExport} />}
        {csvImportFile && <CSVImportDialog
            file={csvImportFile}
            attributeChainAttributesResolver={csvImportContext.attributeChainAttributesResolver || DEFAULT_CSV_IMPORT_CONTEXT.attributeChainAttributesResolver}
            onAttributsLoad={csvImportContext.onAttributesLoad || DEFAULT_CSV_IMPORT_CONTEXT.onAttributesLoad}
            onImport={csvImportContext.onImport || DEFAULT_CSV_IMPORT_CONTEXT.onImport}
            onClose={closeCSVImport} />}
    </>;
};