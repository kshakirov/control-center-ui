import {
    useState,
    useEffect,
    useMemo,
    useCallback
} from 'react';

import {
    Stack,
    Tab
} from '@mui/material';

import Tabs from '../../../common/Tabs';
import ContentTabData from './data/ContentTabData';
import Audits from './audit/Audits';

const TABS_FOR_LOADING = Array.from({
    length: 1
}, (_value, index) => ({
    id: `content-for-loading-${index}`,
    name: 'Loading'
}));

const AUDITS_TAB = {
    id: 'audits',
    name: 'Audits'
};

export default function Content({
    loading = false,
    disabled = false,
    entity = {},
    changedProperties = {},
    onLoadEntities,
    onLoadAudits,
    onDownloadFile,
    onDownloadFromExternalUrl,
    onChange
}) {
    const [localLoading, setLocalLoading] = useState(loading);
    const [tabs, setTabs] = useState([]);
    const [tabsById, setTabsById] = useState(() => new Map());
    const [currentTab, setCurrentTab] = useState(undefined);

    useEffect(() => {
        const tabs = loading ? TABS_FOR_LOADING : (entity.tabs || []).concat(onLoadAudits ? AUDITS_TAB : []);
        const tabsById = tabs.reduce((result, tab) => {
            result.set(tab.id, tab);
            return result;
        }, new Map());

        setLocalLoading(loading);
        setTabs(tabs);
        setTabsById(tabsById);
        setCurrentTab(currentTab => {
            const id = currentTab && tabsById.has(currentTab.id) ? currentTab.id : tabsById.keys().next().value;

            return {
                id: id,
                content: (tabsById.get(id) || {}).content || [] // Ignore changedProperties here
            };
        });
    }, [loading, entity.tabs, onLoadAudits]);

    const renderedTabs = useMemo(
        () => tabs.map(tab => <Tab key={tab.id} label={tab.name} value={tab.id} />), [tabs]);

    const changeCurrentTabId = useCallback((_event, newTabId) => setCurrentTab({
        id: newTabId,
        content: ((tabsById.get(newTabId) || {}).content || []).map(contentItem => {
            if (changedProperties.hasOwnProperty(contentItem.path)) {
                return {
                    ...contentItem,
                    value: changedProperties[contentItem.path].value
                };
            }

            return contentItem;
        })
    }), [tabsById, changedProperties]);

    return <Stack spacing={1}>
        <Tabs
            value={currentTab?.id}
            onChange={changeCurrentTabId}>{renderedTabs}</Tabs>
        {currentTab?.id !== AUDITS_TAB.id && <ContentTabData
            loading={localLoading}
            disabled={disabled}
            content={currentTab?.content}
            onLoadEntities={onLoadEntities}
            onLoadAudits={onLoadAudits}
            onDownloadFile={onDownloadFile}
            onDownloadFromExternalUrl={onDownloadFromExternalUrl}
            onChange={onChange} />}
        {onLoadAudits && currentTab?.id === AUDITS_TAB.id && <Audits
            onLoadAudits={onLoadAudits} />}
    </Stack>;
}