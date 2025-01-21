import {
    useMemo
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Stack,
    Tabs,
    Tab,
    tabClasses
} from '@mui/material';

import ErrorIcon from '@mui/icons-material/Error';

import TABS from './ContentTabs';

const LocalTab = styled(Tab)(() => ({
    minHeight: 'unset'
}));

const TABS_AS_ARRAY = Object.values(TABS);

const getTabsContext = (
    properties = {},
    selectedTabIdentifier
) => {
    const tabs = TABS_AS_ARRAY
        .filter(tab => tab.show instanceof Function ? tab.show(properties) : tab.show);
    const current = (selectedTabIdentifier ? tabs.find(tab => tab.id === selectedTabIdentifier) : undefined) || tabs[0];

    return {
        available: tabs,
        current: current,
        currentIndex: tabs.indexOf(current),
        errorIds: tabs
            .filter(tab => tab.error instanceof Function ? tab.error(properties) : !!tab.error)
            .map(tab => tab.id)
    };
};

const TAB_ROOT_CLASS_SELECTOR = `.${tabClasses.root}`;

const findTabElement = element => element?.closest(TAB_ROOT_CLASS_SELECTOR);

export default function Content({
    loading = false,
    processing = false,
    syncOperation = {},
    pipes = [],
    entityTypes = [],
    attributes = [],
    schemas = [],
    filters = [],
    operations = [],
    fileValidators = [],
    validationState = {},
    selectedTabIdentifier,
    onSelectedTabIdentifier = () => {},
    onChange = () => {},
    onRefreshLastRun,
    onUploadFile,
    onValidateFile,
    onRefreshFiles,
    onDownloadFile,
    onDeleteFile
}) {
    const properties = useMemo(() => ({
        loading,
        processing,
        syncOperation,
        pipes,
        entityTypes,
        attributes,
        schemas,
        filters,
        operations,
        fileValidators,
        validationState,
        onChange,
        onRefreshLastRun,
        onUploadFile,
        onValidateFile,
        onRefreshFiles,
        onDownloadFile,
        onDeleteFile
    }), [
        loading,
        processing,
        syncOperation,
        pipes,
        entityTypes,
        attributes,
        schemas,
        filters,
        operations,
        fileValidators,
        validationState,
        onChange,
        onRefreshLastRun,
        onUploadFile,
        onValidateFile,
        onRefreshFiles,
        onDownloadFile,
        onDeleteFile
    ]);
    
    const tabContext = useMemo(() => getTabsContext(properties, selectedTabIdentifier), [properties, selectedTabIdentifier]);

    return <Stack spacing={1}>
        <Tabs
            variant="scrollable"
            scrollButtons
            allowScrollButtonsMobile
            value={tabContext.currentIndex}
            onChange={event => onSelectedTabIdentifier(findTabElement(event.target)?.dataset?.tabId)}
        >
            {tabContext.available.map(tab => <LocalTab
                key={tab.id}
                data-tab-id={tab.id}
                label={tab.title}
                icon={tabContext.errorIds.includes(tab.id) ? <ErrorIcon
                    fontSize="small"
                    color="error" /> : undefined}
                iconPosition="end" />)}
        </Tabs>
        {tabContext.current?.render(properties)}
    </Stack>;
}