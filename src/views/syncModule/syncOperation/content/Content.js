import {
    useState,
    useMemo
} from 'react';

import {
    Tabs,
    Tab
} from '@mui/material';

import TABS from './ContentTabs';

const getTabsContext = (
    properties = {},
    selectedTabIdentifier
) => {
    const tabs = TABS.filter(tab => typeof tab.show === 'function' ? tab.show(properties) : tab.show);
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
    schemas = [],
    filters = [],
    operations = [],
    validationState = {},
    onChange = () => {},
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
        schemas,
        filters,
        operations,
        validationState,
        onChange,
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
        schemas,
        filters,
        operations,
        validationState,
        onChange,
        onRefreshFiles,
        onUploadFile,
        onDownloadFile,
        onDeleteFile
    ]);

    const [selectedTabIdentifier, setSelectedTabIdentifier] = useState(undefined);
    
    const tabContext = useMemo(() => getTabsContext(properties, selectedTabIdentifier), [properties, selectedTabIdentifier]);

    return <>
        <Tabs
            variant="scrollable"
            scrollButtons
            allowScrollButtonsMobile
            value={tabContext.currentIndex}
            onChange={event => setSelectedTabIdentifier(event.target.dataset.tabId)}
        >
            {tabContext.available.map(tab => <Tab key={tab.id} data-tab-id={tab.id} label={tab.title} />)}
        </Tabs>
        {tabContext.current?.render(properties)}
    </>;
}