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
import ContentTabData from './ContentTabData';

const tabsForLoading = Array.from({
    length: 1
}, (_value, index) => ({
    id: `content-for-loading-${index}`,
    name: 'Loading'
}));

export default function Content({
    loading = false,
    disabled = false,
    entity = {},
    changedProperties = {},
    onLoadEntities,
    onChange
}) {
    const [localLoading, setLocalLoading] = useState(loading);
    const [tabs, setTabs] = useState([]);
    const [tabsById, setTabsById] = useState(() => new Map());
    const [currentTab, setCurrentTab] = useState(undefined);

    useEffect(() => {
        const tabs = loading ? tabsForLoading : (entity.tabs || []);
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
    }, [loading, entity.tabs]);

    const renderedTabs = useMemo(
        () => tabs.map(tab => <Tab key={tab.id} label={tab.name} value={tab.id} />), [tabs]);

    const changeCurrentTabId = useCallback((_event, newTabId) => setCurrentTab({
        id: newTabId,
        content: ((tabsById.get(newTabId) || {}).content || []).map(contentItem => {
            const changedValue = changedProperties[contentItem.path];
            if (changedValue !== undefined) {
                return {
                    ...contentItem,
                    value: changedValue
                };
            }

            return contentItem;
        })
    }), [tabsById, changedProperties]);

    return <Stack spacing={2}>
        <Tabs
            variant="scrollable"
            scrollButtons
            allowScrollButtonsMobile
            value={currentTab?.id}
            onChange={changeCurrentTabId}>{renderedTabs}</Tabs>
        <ContentTabData
            loading={localLoading}
            disabled={disabled}
            content={currentTab?.content}
            onLoadEntities={onLoadEntities}
            onChange={onChange} />
    </Stack>;
}