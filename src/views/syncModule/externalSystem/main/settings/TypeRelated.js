import {
    useCallback
} from 'react';

import FormControInput from '../../../../common/FormControlInput';

import OpenERPSettings from './OpenERPSettings';
import AmazonSettings from './AmazonSettings';
import MQSettings from './MQSettings';

import systemTypeUtils from '../../utils/systemType';

export default function TypeRelated({
    loading = false,
    disabled = false,
    externalSystem = {},
    validationState = {},
    onChange = () => {}
}) {
    const changeOpenERP = useCallback(changedProperties => onChange && onChange(({
        openERP = {}
    }) => ({
        openERP: {
            ...openERP,
            ...changedProperties
        }
    })), [onChange]);

    const changeAmazon = useCallback(changedProperties => onChange && onChange(({
        amazon = {}
    }) => ({
        amazon: {
            ...amazon,
            ...changedProperties
        }
    })), [onChange]);

    const changeMQ = useCallback(changedProperties => onChange && onChange(({
        mq = {}
    }) => ({
        mq: {
            ...mq,
            ...changedProperties
        }
    })), [onChange]);

    return <>
        {externalSystem.type !== systemTypeUtils.TYPES.AMAZON.id && <FormControInput
            id="external-system-base-url"
            label="Base URL"
            loading={loading}
            disabled={disabled}
            error={!!validationState.baseUrl}
            helper={validationState.baseUrl}
            value={externalSystem.baseUrl}
            onChange={baseUrl => onChange({
                baseUrl: baseUrl
            })} />}
        {externalSystem.type === systemTypeUtils.TYPES.OPEN_ERP.id && <OpenERPSettings
            loading={loading}
            disabled={disabled}
            data={externalSystem.openERP || {}}
            validationState={validationState.openERP || {}}
            onChange={changeOpenERP} />}
        {externalSystem.type === systemTypeUtils.TYPES.AMAZON.id && <AmazonSettings
            loading={loading}
            disabled={disabled}
            data={externalSystem.amazon || {}}
            validationState={validationState.amazon || {}}
            onChange={changeAmazon} />}
        {externalSystem.type === systemTypeUtils.TYPES.MQ.id && <MQSettings
            loading={loading}
            disabled={disabled}
            data={externalSystem.mq || {}}
            validationState={validationState.mq || {}}
            onChange={changeMQ} />}
    </>;
}