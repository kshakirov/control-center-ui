import {
    useState,
    useCallback,
    useMemo
} from 'react';

import {
    Stack,
    Button,
    Alert,
    Typography
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';

import DragDropList from '../../../../common/dragDropList/DragDropList';

import TestArgRow from './TestArgRow';

import testUtils from '../../utils/test';

const testArgsForLoading = Array.from({
    length: 2
}, () => ({
    id: testUtils.createArgsIndex(),
    typeId: testUtils.TYPES.STRING.id
}));

export default function Testing({
    loading = false,
    disabled = false,
    converter = {},
    onChange = () => {}
}) {
    const [scriptExecuting, setScriptExecuting] = useState(false);

    const testArgs = useMemo(() => converter.testArgs || [], [converter.testArgs]);
    const testResults = useMemo(() => converter.testResults || [], [converter.testResults]);

    const changeTestArgs = useCallback((
        testArgs = []
    ) => {
        onChange({
            testArgs: testArgs
        });
    }, [onChange]);

    const changeTestResults = useCallback((
        testResults = []
    ) => {
        onChange({
            testResults: testResults
        });
    }, [onChange]);

    const create = useCallback(() => changeTestArgs([
        ...testArgs,
        {
            id: testUtils.createArgsIndex(),
            typeId: testUtils.TYPES.NONE.id
        }
    ]), [testArgs, changeTestArgs]);

    const update = useCallback(newTestArg => changeTestArgs(
        testArgs.map(testArg => testArg.id === newTestArg.id ? newTestArg : testArg)), [testArgs, changeTestArgs]);

    const remove = useCallback(id => changeTestArgs(
        testArgs.filter(testArg => testArg.id !== id)), [testArgs, changeTestArgs]);

    const reorder = useCallback((sourceIndex, destinationIndex) => {
        const newTestArgs = [
            ...testArgs
        ];

        const [testArgsToMove] = newTestArgs.splice(sourceIndex, 1);
        newTestArgs.splice(destinationIndex, 0, testArgsToMove);

        changeTestArgs(newTestArgs);
    }, [testArgs, changeTestArgs]);

    const run = useCallback(() => {
        setScriptExecuting(true);

        testUtils.run(
            converter.language,
            converter.name,
            converter.code,
            converter.testArgs
        ).then(result => changeTestResults([
            result,
            ...testResults
        ])).finally(() => setScriptExecuting(false));
    }, [converter, testResults, changeTestResults]);

    const renderedTestResults = useMemo(() => testResults.map(testResult => <Alert
        severity={testResult.success ? 'success' : 'error'}
        key={testResult.id}
        onClose={() => changeTestResults(testResults.filter(testResultToFilter => testResult.id !== testResultToFilter.id))}
    >{testResult.value}</Alert>), [testResults, changeTestResults]);

    return <Stack spacing={1}>
        <Stack direction="row" spacing={1}>
            <Button
                size="small"
                variant="outlined"
                startIcon={<AddIcon fontSize="inherit" />}
                disabled={loading || disabled}
                onClick={create}>Argument</Button>
            <Button
                size="small"
                variant="outlined"
                color="success"
                startIcon={<PlayCircleOutlineIcon fontSize="inherit" />}
                disabled={loading || disabled || scriptExecuting}
                onClick={run}>Run</Button>
        </Stack>
        <DragDropList
            droppableId="enums"
            emptyMessage="The list of arguments is empty. Use the button above to add new argument"
            loading={loading}
            disabled={disabled}
            items={testArgs}
            itemsForLoading={testArgsForLoading}
            itemRenderer={(testArgRow, index) => <TestArgRow
                loading={loading}
                disabled={disabled}
                number={index}
                testArgRow={testArgRow}
                onUpdate={update}
                onRemove={remove} />}
            onChange={reorder} />
        {testResults.length > 0 && (<Stack spacing={1}>
            <Typography variant="h6">Results</Typography>
            {renderedTestResults}
        </Stack>)}
    </Stack>;
}