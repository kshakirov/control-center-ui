import {
    useState,
    useCallback
} from 'react';

import {
    Stack,
    FormControlLabel,
    Checkbox
} from '@mui/material';

import {
    styled
} from '@mui/material/styles';

import OperationStatusSelectRow from './OperationStatusSelectRow';

const FormControlLabelWithoutMargins = styled(FormControlLabel)(() => ({
    margin: 0
}));

const normalizeLocalState = localState => {
    if (!localState.completed) {
        delete localState.finished;
        delete localState.stopped;
    }

    return localState;
};

export default function OperationStatusSelect({
    searchValue = {},
    setSearchValueFunc = () => {}
}) {
    const [localState, setLocalValue] = useState(searchValue);

    const changeLocalState = useCallback(newProperties => setLocalValue(localState => {
        const newLocalState = normalizeLocalState({
            ...localState,
            ...newProperties
        });

        setSearchValueFunc && setSearchValueFunc(newLocalState);

        return newLocalState;
    }), [setSearchValueFunc]);

    return <Stack spacing={0}>
        <OperationStatusSelectRow label="Status">
            <FormControlLabelWithoutMargins
                control={<Checkbox />}
                label="Completed"
                checked={localState.completed || false}
                onChange={(_event, value) => changeLocalState({
                    completed: value
                })} />
            <FormControlLabelWithoutMargins
                control={<Checkbox />}
                label="Not completed"
                checked={localState.notCompleted || false}
                onChange={(_event, value) => changeLocalState({
                    notCompleted: value
                })} />
        </OperationStatusSelectRow>
        {localState.completed && <OperationStatusSelectRow label="Completed">
            <FormControlLabelWithoutMargins
                control={<Checkbox />}
                label="Finished"
                checked={localState.finished || false}
                onChange={(_event, value) => changeLocalState({
                    finished: value
                })} />
            <FormControlLabelWithoutMargins
                control={<Checkbox />}
                label="Stopped"
                checked={localState.stopped || false}
                onChange={(_event, value) => changeLocalState({
                    stopped: value
                })} />
        </OperationStatusSelectRow>}
        <OperationStatusSelectRow label="Errors">
            <FormControlLabelWithoutMargins
                control={<Checkbox />}
                label="With errors"
                checked={localState.hasErrors || false}
                onChange={(_event, value) => changeLocalState({
                    hasErrors: value
                })} />
            <FormControlLabelWithoutMargins
                control={<Checkbox />}
                label="Without errors"
                checked={localState.hasNoErrors || false}
                onChange={(_event, value) => changeLocalState({
                    hasNoErrors: value
                })} />
        </OperationStatusSelectRow>
        <OperationStatusSelectRow label="Require approval">
            <FormControlLabelWithoutMargins
                control={<Checkbox />}
                label="Yes"
                checked={localState.requiredApproval || false}
                onChange={(_event, value) => changeLocalState({
                    requiredApproval: value
                })} />
            <FormControlLabelWithoutMargins
                control={<Checkbox />}
                label="No"
                checked={localState.notRequiredApproval || false}
                onChange={(_event, value) => changeLocalState({
                    notRequiredApproval: value
                })} />
        </OperationStatusSelectRow>
    </Stack>;
}