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

import GraphConfigurationRow from './GraphConfigurationRow';
import GraphAttributeSelectionDialog from './GraphAttributeSelectionDialog';

const graphConfigurationsForLoading = Array.from({
    length: 2
}, (_value, index) => ({
    id: `graph-configuration-for-loading-${index}`
}));

export default function GraphConfigurations({
    loading = false,
    disabled = false,
    attributeSet = {},
    attributes = [],
    onChange = () => {}
}) {
    const graphAttributes = useMemo(() => (attributes || []).filter(attribute => attribute.graph), [attributes]);

    const attributesAsMapById = useMemo(() => (attributes || []).reduce((result, attribute) => {
        result.set(attribute.id, attribute);
        return result;
    }, new Map()), [attributes]);

    const graphConfigurations = useMemo(() => attributeSet.graphConfigurations || [], [attributeSet.graphConfigurations]);

    const availableAttributes = useMemo(() => {
        const selectedAttributeIds = graphConfigurations.map(graphConfiguration => graphConfiguration.attributeId);

        return graphAttributes.filter(attribute => !selectedAttributeIds.includes(attribute.id));
    }, [graphAttributes, graphConfigurations]);

    const graphConfigurationsForRendering = useMemo(() => graphConfigurations.map(graphConfiguration => ({
        ...graphConfiguration,
        id: graphConfiguration.attributeId,
        attribute: attributesAsMapById.get(graphConfiguration.attributeId)
    })), [graphConfigurations, attributesAsMapById]);

    const [selectAttributes, setSelectAttributes] = useState(false);

    const changeGraphConfigurations = useCallback((
        graphConfigurations = []
    ) => {
        onChange({
            graphConfigurations
        });
    }, [onChange]);

    const add = useCallback(attributeIds => changeGraphConfigurations([
        ...graphConfigurations,
        ...attributeIds.map(attributeId => ({
            attributeId
        }))
    ]), [graphConfigurations, changeGraphConfigurations]);

    const changeValue = useCallback(
        (attributeId, value) => changeGraphConfigurations(graphConfigurations.map(graphConfiguration => graphConfiguration.attributeId === attributeId ? {
            ...graphConfiguration,
            value
        } : graphConfiguration)),
        [graphConfigurations, changeGraphConfigurations]);

    const remove = useCallback(
        attributeId => changeGraphConfigurations(graphConfigurations.filter(graphConfiguration => graphConfiguration.attributeId !== attributeId)),
        [graphConfigurations, changeGraphConfigurations]);

    const reorder = useCallback((sourceIndex, destinationIndex) => {
        const newGraphConfigurations = [
            ...graphConfigurations
        ];

        const [graphConfigurationsToMove] = newGraphConfigurations.splice(sourceIndex, 1);
        newGraphConfigurations.splice(destinationIndex, 0, graphConfigurationsToMove);

        changeGraphConfigurations(newGraphConfigurations);
    }, [graphConfigurations, changeGraphConfigurations]);

    return <>
        <Stack spacing={2}>
            <Box alignSelf="flex-start">
                <Button
                    size="small"
                    variant="outlined"
                    startIcon={<AddIcon fontSize="inherit" />}
                    disabled={loading || disabled}
                    onClick={() => setSelectAttributes(true)}>Graph configuration</Button>
            </Box>
            <DragDropList
                droppableId="graphConfigurations"
                emptyMessage="The list of graph configurations is empty. Use the button above to add"
                loading={loading}
                disabled={disabled}
                items={graphConfigurationsForRendering}
                itemsForLoading={graphConfigurationsForLoading}
                itemRenderer={graphConfigurationRow => <GraphConfigurationRow
                    loading={loading}
                    disabled={disabled}
                    graphConfigurationRow={graphConfigurationRow}
                    onValueChange={changeValue}
                    onRemove={remove} />}
                onChange={reorder} />
        </Stack>
        {selectAttributes && <GraphAttributeSelectionDialog
            attributes={availableAttributes}
            onSelect={add}
            onClose={() => setSelectAttributes(false)} />}
    </>;
}