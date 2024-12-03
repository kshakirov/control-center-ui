import {
    useState,
    useCallback,
    useMemo
} from 'react';

import {
    Box,
    Stack,
    Button
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';

import DragDropList from '../../../common/dragDropList/DragDropList';

import TabRow from './TabRow';
import TabSelectionDialog from './TabSelectionDialog';

const tabsForLoading = Array.from({
    length: 2
}, (_value, index) => ({
    id: `tab-for-loading-${index}`
}));

export default function Enums({
    loading = false,
    disabled = false,
    attributeSet = {},
    tabs = [],
    onChange = () => {}
}) {
    const tabsAsMapById = useMemo(() => (tabs || []).reduce((result, tab) => {
        result.set(tab.id, tab);
        return result;
    }, new Map()), [tabs]);

    const selectedTabIds = useMemo(() => attributeSet.tabIds || [], [attributeSet.tabIds]);

    const availableTabs = useMemo(
        () => tabs.filter(tab => !selectedTabIds.includes(tab.id)), [tabs, selectedTabIds]);

    const selectedTabs = useMemo(() => selectedTabIds.map(selectedTabId => tabsAsMapById.get(selectedTabId) || ({
        id: selectedTabId
    })), [selectedTabIds, tabsAsMapById]);

    const [selectTabs, setSelectTabs] = useState(false);

    const changeTabs = useCallback((
        tabIds = []
    ) => {
        onChange({
            tabIds: [...new Set(tabIds)]
        });
    }, [onChange]);

    const add = useCallback(newTabIds => changeTabs([
        ...selectedTabIds,
        ...newTabIds
    ]), [selectedTabIds, changeTabs]);

    const remove = useCallback(
        id => changeTabs(selectedTabIds.filter(selectedTabId => selectedTabId !== id)),
        [selectedTabIds, changeTabs]);

    const reorder = useCallback((sourceIndex, destinationIndex) => {
        const newTabIds = [
            ...selectedTabIds
        ];

        const [tabIdsToMove] = newTabIds.splice(sourceIndex, 1);
        newTabIds.splice(destinationIndex, 0, tabIdsToMove);

        changeTabs(newTabIds);
    }, [selectedTabIds, changeTabs]);

    return <>
        <Stack spacing={1}>
            <Box alignSelf="flex-start">
                <Button
                    size="small"
                    variant="outlined"
                    startIcon={<AddIcon fontSize="inherit" />}
                    disabled={loading || disabled}
                    onClick={() => setSelectTabs(true)}>Tab</Button>
            </Box>
            <DragDropList
                droppableId="tabs"
                emptyMessage="The list of tabs is empty. Use the button above to add tab"
                loading={loading}
                disabled={disabled}
                items={selectedTabs}
                itemsForLoading={tabsForLoading}
                itemRenderer={tabRow => <TabRow
                    loading={loading}
                    disabled={disabled}
                    tabRow={tabRow}
                    onRemove={remove} />}
                onChange={reorder} />
        </Stack>
        {selectTabs && <TabSelectionDialog
            tabs={availableTabs}
            onSelect={add}
            onClose={() => setSelectTabs(false)} />}
    </>;
}