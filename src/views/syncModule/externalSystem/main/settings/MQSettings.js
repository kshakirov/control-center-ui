import FormControInput from '../../../../common/FormControlInput';

export default function MQSettings({
    loading = false,
    disabled = false,
    data = {},
    validationState = {},
    onChange = () => {}
}) {
    return <>
        <FormControInput
            id="external-system-mq-login"
            label="Login"
            loading={loading}
            disabled={disabled}
            error={!!validationState.login}
            helper={validationState.login}
            value={data.login}
            onChange={login => onChange({
                login: login
            })} />
        <FormControInput
            id="external-system-mq-password"
            label="Password"
            loading={loading}
            disabled={disabled}
            error={!!validationState.password}
            helper={validationState.password}
            value={data.password}
            onChange={password => onChange({
                password: password
            })} />
        <FormControInput
            id="external-system-mq-queue"
            label="Queue"
            loading={loading}
            disabled={disabled}
            error={!!validationState.queue}
            helper={validationState.queue}
            value={data.queue}
            onChange={queue => onChange({
                queue: queue
            })} />
    </>;
}