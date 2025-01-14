import {
    useMemo
} from 'react';

import {
    Stack,
    Tabs,
    Tab
} from '@mui/material';

import TABS from './ContentTabs';

const TABS_AS_ARRAY = Object.values(TABS);

const getTabsContext = (
    properties = {},
    selectedTabIdentifier
) => {
    const tabs = TABS_AS_ARRAY.filter(tab => typeof tab.show === 'function' ? tab.show(properties) : tab.show);
    const current = (selectedTabIdentifier ? tabs.find(tab => tab.id === selectedTabIdentifier) : undefined) || tabs[0];

    return {
        available: tabs,
        current: current,
        currentIndex: tabs.indexOf(current)
    };
};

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
    onRefreshFiles,
    onUploadFile,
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
        onRefreshFiles,
        onUploadFile,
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
        onRefreshFiles,
        onUploadFile,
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
            onChange={event => onSelectedTabIdentifier(event.target.dataset.tabId)}
        >
            {tabContext.available.map(tab => <Tab key={tab.id} data-tab-id={tab.id} label={tab.title} />)}
        </Tabs>
        {tabContext.current?.render(properties)}
    </Stack>;
}