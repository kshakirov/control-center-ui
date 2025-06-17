import {
    useState,
    useCallback
} from 'react';

import {
    Stack,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button
} from '@mui/material';

import FormControInput from '../../../common/FormControlInput';
import SingleSelect from '../../../common/SingleSelect';

import dataUtils from '../../../common/utils/data';

import systemTypeUtils from '../utils/systemType';
import entityTypeUtils from '../utils/entityType';
import CustomAttributes from "../customAttributes/CustomAttributes";

const TRIGGER_TYPES_AS_MENU_ITEMS = Object.values(entityTypeUtils.TRIGGER_TYPES);

export default function AddDialog({
    type = systemTypeUtils.TYPES.AMAZON.id,
    entityType = {},
    onSave = () => {},
    onClose = () => {}
}) {
    const [localEntityType, setLocalEntityType] = useState(entityType);
    const [validationState, setValidationState] = useState({});

    const changeLocalEntityType = useCallback(changedProperties => setLocalEntityType(localEntityType => ({
        ...localEntityType,
        ...(changedProperties instanceof Function ? changedProperties(localEntityType) : changedProperties)
    })), []);

    const changeLocalEntityTypeWrite = useCallback(changedProperties => changeLocalEntityType(({
        write = {}
    }) => ({
        write: {
            ...write,
            ...changedProperties
        }
    })), [changeLocalEntityType]);

    const changeLocalEntityTypeRead = useCallback(changedProperties => changeLocalEntityType(({
        read = {}
    }) => ({
        read: {
            ...read,
            ...changedProperties
        }
    })), [changeLocalEntityType]);

    const changeLocalEntityTypeFilter = useCallback(changedProperties => changeLocalEntityType(({
        filter = {}
    }) => ({
        filter: {
            ...filter,
            ...changedProperties
        }
    })), [changeLocalEntityType]);

    const save = useCallback(() => {
        if (!onSave) {
            return;
        }

        const validationResult = entityTypeUtils.validate(type, localEntityType);
        setValidationState(validationResult);

        if (Object.keys(validationResult).length > 0) {
            return;
        }

        onSave(localEntityType);
    }, [onSave, type, localEntityType]);

    return <Dialog open fullWidth onClose={onClose}>
        <DialogTitle>Edit '{localEntityType.name}'</DialogTitle>
        <DialogContent dividers>
            <Stack spacing={1}>
                <FormControInput
                    id="edit-enity-type-id"
                    label="Entity type id"
                    type="number"
                    error={!!validationState.id}
                    helper={validationState.id}
                    value={localEntityType.id}
                    onChange={id => changeLocalEntityType({
                        id: id
                    })} />
                <FormControInput
                    id="edit-enity-type-name"
                    label="Entity type name"
                    error={!!validationState.name}
                    helper={validationState.name}
                    value={localEntityType.name}
                    onChange={name => changeLocalEntityType({
                        name: name
                    })} />
                {type === systemTypeUtils.TYPES.OPEN_ERP.id && <>
                    <FormControInput
                        id="edit-enity-type-openerp-write-model"
                        label="Write model"
                        value={localEntityType.write?.model || ''}
                        onChange={model => changeLocalEntityTypeWrite({
                            model: model
                        })} />
                    <FormControInput
                        id="edit-enity-type-openerp-write-page-size"
                        label="Write page size"
                        type="number"
                        value={localEntityType.write?.pageSize || ''}
                        onChange={pageSize => changeLocalEntityTypeWrite({
                            pageSize: dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, pageSize)
                        })} />
                    <FormControInput
                        id="edit-enity-type-openerp-read-model"
                        label="Read model"
                        value={localEntityType.read?.model || ''}
                        onChange={model => changeLocalEntityTypeRead({
                            model: model
                        })} />
                    <FormControInput
                        id="edit-enity-type-openerp-read-page-size"
                        label="Read page size"
                        type="number"
                        value={localEntityType.read?.pageSize || ''}
                        onChange={pageSize => changeLocalEntityTypeRead({
                            pageSize: dataUtils.convert(dataUtils.CONVERT_TYPES.NUMBER, pageSize)
                        })} />
                </>}
                {systemTypeUtils.hasRestTemplates(type) && <>
                    <FormControInput
                        id="edit-enity-type-rest-write-url"
                        label="Write relative url"
                        value={localEntityType.write?.url || ''}
                        onChange={url => changeLocalEntityTypeWrite({
                            url: url
                        })} />
                    <FormControInput
                        id="edit-enity-type-rest-write-method"
                        label="Write HTTP method"
                        value={localEntityType.write?.method || ''}
                        onChange={method => changeLocalEntityTypeWrite({
                            method: method
                        })} />
                    <FormControInput
                        id="edit-enity-type-rest-read-url"
                        label="Read relative url"
                        value={localEntityType.read?.url || ''}
                        onChange={url => changeLocalEntityTypeRead({
                            url: url
                        })} />
                    <FormControInput
                        id="edit-enity-type-rest-read-method"
                        label="Read HTTP method"
                        value={localEntityType.read?.method || ''}
                        onChange={method => changeLocalEntityTypeRead({
                            method: method
                        })} />
                    <FormControInput
                        id="edit-enity-type-rest-filter-url"
                        label="Filter relative url"
                        value={localEntityType.filter?.url || ''}
                        onChange={url => changeLocalEntityTypeFilter({
                            url: url
                        })} />
                    <FormControInput
                        id="edit-enity-type-rest-filter-method"
                        label="Filter HTTP method"
                        value={localEntityType.filter?.method || ''}
                        onChange={method => changeLocalEntityTypeFilter({
                            method: method
                        })} />
                </>}
                <SingleSelect
                    id="edit-enity-type-trigger"
                    label="Trigger type"
                    menuItems={TRIGGER_TYPES_AS_MENU_ITEMS}
                    value={localEntityType.trigger || ''}
                    onChange={trigger => changeLocalEntityType({
                        trigger: trigger
                    })} />
                <FormControInput
                    id="edit-enity-type-external-id"
                    label="External id"
                    value={localEntityType.externalId || ''}
                    onChange={externalId => changeLocalEntityType({
                        externalId: externalId
                    })} />
                <CustomAttributes
                    customAttributes={localEntityType.customAttributes}
                    onChange={customAttributes => changeLocalEntityType({
                        customAttributes: customAttributes
                    })} />
            </Stack>
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="contained"
                onClick={save}>Save</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={() => onClose && onClose()}>Close</Button>
        </DialogActions>
    </Dialog>;
}