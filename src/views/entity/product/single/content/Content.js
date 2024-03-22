import {
    useState,
    useEffect,
    useMemo
} from 'react';

import {
    Stack,
    Tab
} from '@mui/material';

import Tabs from '../../../../common/Tabs';
import ContentTabData from './ContentTabData';

const entityForLoading = Array.from({
    length: 1
}, (_value, index) => ({
    id: `content-for-loading-${index}`,
    name: 'Loading'
}));

export default function Content({
    loading = false,
    disabled = false,
    entity = {}
}) {
    const [tabs, setTabs] = useState([]);
    const [tabsById, setTabsById] = useState(() => new Map());
    const [tabId, setTabId] = useState(undefined);

    useEffect(() => {
        const tabs = loading ? entityForLoading : (entity.tabs || []);
        const tabsById = tabs.reduce((result, tab) => {
            result.set(tab.id, tab);
            return result;
        }, new Map());

        setTabs(tabs);
        setTabsById(tabsById);
        setTabId(currentTabId => {
            if (!currentTabId || !tabsById.has(currentTabId)) {
                return tabsById.keys().next().value;
            }

            return currentTabId;
        });
    }, [loading, entity]);

    const renderedTabs = useMemo(
        () => tabs.map(tab => <Tab key={tab.id} label={tab.name} value={tab.id} />), [tabs]);

    return <Stack spacing={2}>
        <Tabs
            variant="scrollable"
            scrollButtons
            allowScrollButtonsMobile
            value={tabId}
            onChange={(_event, newTabId) => setTabId(newTabId)}>{renderedTabs}</Tabs>
        <ContentTabData
            loading={loading}
            disabled={disabled}
            content={(tabsById.get(tabId) || {}).content || []} />
    </Stack>;
}